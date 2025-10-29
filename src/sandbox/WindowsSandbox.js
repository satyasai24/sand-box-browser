const { exec } = require('child_process');

class WindowsSandbox {
    constructor(wsbPath) {
        this.wsbPath = wsbPath;
    }

    launch() {
        return new Promise((resolve, reject) => {
            exec(`start "" "${this.wsbPath}"`, (error, stdout, stderr) => {
                if (error) {
                    reject(`Error launching sandbox: ${error.message}`);
                    return;
                }
                if (stderr) {
                    reject(`Error launching sandbox: ${stderr}`);
                    return;
                }
                resolve('Sandbox launched successfully.');
            });
        });
    }
}

module.exports = WindowsSandbox;
