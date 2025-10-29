const axios = require('axios');

class PhishingDetector {
    constructor(apiKey) {
        this.apiKey = apiKey;
        this.apiUrl = 'https://api.arya.ai/v1/phishing'; // Placeholder URL
    }

    async checkUrl(url) {
        try {
            const response = await axios.post(this.apiUrl, { url }, {
                headers: {
                    'Authorization': `Bearer ${this.apiKey}`
                }
            });
            return response.data;
        } catch (error) {
            console.error('Error checking URL:', error);
            return null;
        }
    }
}

module.exports = PhishingDetector;
