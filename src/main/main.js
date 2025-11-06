const { app, BrowserWindow, session, ipcMain } = require('electron');
const path = require('path');
const logger = require('../logging/logger');
const PasswordManager = require('../password_manager/PasswordManager');
const PhishingDetector = require('../security/PhishingDetector');
const PolicyManager = require('../policy/PolicyManager');
require('dotenv').config();

const policyManager = new PolicyManager(process.env.POLICY_URL);
const pm = new PasswordManager('SecureBrowser', policyManager);
const pd = new PhishingDetector(process.env.API_KEY);

function createWindow(policies) {
    logger.info('Creating new browser window.');
    const ses = session.fromPartition('persist:app', { cache: false });
    const win = new BrowserWindow({
        width: 800,
        height: 600,
        webPreferences: {
            sandbox: true,
            preload: path.join(__dirname, 'preload.js'),
        }
    });

    const startUrl = policies.startUrl || 'index.html';
    win.loadFile(startUrl);

    win.on('closed', () => {
        ses.clearStorageData();
    });

    ses.webRequest.onHeadersReceived((details, callback) => {
        callback({
            responseHeaders: {
                ...details.responseHeaders,
                'Content-Security-Policy': [
                    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:;"
                ]
            }
        });
    });

    ses.webRequest.onBeforeRequest({ urls: ['*://*/*'] }, async (details, callback) => {
        if (details.resourceType === 'mainFrame') {
            const result = await pd.checkUrl(details.url);
            if (result && result.isPhishing) {
                logger.warn(`Phishing attempt detected and blocked for URL: ${details.url}`);
                callback({ cancel: true });
                win.loadFile(path.join(__dirname, 'phishing.html'));
            } else {
                callback({ cancel: false });
            }
        } else {
            callback({ cancel: false });
        }
    });
}

ipcMain.on('save-password', async (event, { account, password }) => {
    logger.info(`Saving password for account: ${account}`);
    await pm.setCredential(account, password);
});

ipcMain.on('get-password', async (event, account) => {
    logger.info(`Retrieving password for account: ${account}`);
    const password = await pm.getCredential(account);
    event.sender.send('password-retrieved', password);
});

ipcMain.on('delete-password', async (event, account) => {
    logger.info(`Deleting password for account: ${account}`);
    await pm.deleteCredential(account);
});

app.whenReady().then(async () => {
    logger.info('App is ready, loading policies.');
    await policyManager.loadPolicies();
    logger.info('Policies loaded, creating window.');
    createWindow(policyManager.policies);
});

app.on('window-all-closed', () => {
    logger.info('All windows closed, quitting app.');
    if (process.platform !== 'darwin') {
        app.quit();
    }
});

app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
        logger.info('App activated, creating new window.');
        createWindow(policyManager.policies);
    }
});
