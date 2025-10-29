const axios = require('axios');

class PolicyManager {
    constructor(policyUrl) {
        this.policyUrl = policyUrl;
        this.policies = {};
    }

    async loadPolicies() {
        try {
            const response = await axios.get(this.policyUrl);
            this.policies = response.data;
        } catch (error) {
            console.error('Error loading policies:', error);
        }
    }

    getPolicy(key) {
        return this.policies[key];
    }
}

module.exports = PolicyManager;
