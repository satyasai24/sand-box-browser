const path = require('path');
const WindowsSandbox = require('./WindowsSandbox');

const wsbPath = path.resolve(__dirname, 'browser.wsb');
const sandbox = new WindowsSandbox(wsbPath);

sandbox.launch()
    .then(console.log)
    .catch(console.error);
