const keytar = require('keytar');

class PasswordManager {
    constructor(service) {
        this.service = service;
    }

    async setCredential(account, password) {
        await keytar.setPassword(this.service, account, password);
    }

    async getCredential(account) {
        return await keytar.getPassword(this.service, account);
    }

    async deleteCredential(account) {
        return await keytar.deletePassword(this.service, account);
    }
}

module.exports = PasswordManager;
