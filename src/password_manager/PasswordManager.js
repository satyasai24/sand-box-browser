const keytar = require('keytar');
const { URL } = require('url');

class PasswordManager {
    constructor(service, policyManager) {
        this.service = service;
        this.policyManager = policyManager;
    }

    isTrustedDomain(url) {
        try {
            const trustedDomains = this.policyManager.getPolicy('trustedDomains') || [];
            const domain = new URL(url).hostname;
            return trustedDomains.some(trustedDomain => domain.endsWith(trustedDomain));
        } catch (error) {
            return false;
        }
    }

    async setCredential(account, password) {
        if (!this.isTrustedDomain(account)) {
            throw new Error('Domain is not trusted.');
        }
        await keytar.setPassword(this.service, account, password);
    }

    async getCredential(account) {
        if (!this.isTrustedDomain(account)) {
            return null;
        }
        return await keytar.getPassword(this.service, account);
    }

    async deleteCredential(account) {
        if (!this.isTrustedDomain(account)) {
            return false;
        }
        return await keytar.deletePassword(this.service, account);
    }
}

module.exports = PasswordManager;
