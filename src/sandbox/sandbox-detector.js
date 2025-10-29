const os = require('os');

const SANDBOX_USERNAME = 'WDAGUtilityAccount';

/**
 * Checks if the application is currently running inside a Windows Sandbox.
 * @returns {boolean} True if the app is inside a sandbox, false otherwise.
 */
function isInsideSandbox() {
    try {
        return os.userInfo().username === SANDBOX_USERNAME;
    } catch (error) {
        // Log the error in a real application, but for now, assume not in sandbox on error.
        console.error('Could not determine username:', error);
        return false;
    }
}

module.exports = { isInsideSandbox };
