const PasswordManager = require('./PasswordManager');

const pm = new PasswordManager('SecureBrowser');

async function main() {
    await pm.setCredential('testuser', 'testpassword');
    const password = await pm.getCredential('testuser');
    console.log(`Retrieved password: ${password}`);
    await pm.deleteCredential('testuser');
    console.log('Credential deleted.');
}

main();
