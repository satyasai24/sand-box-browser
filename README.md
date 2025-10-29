# Secure Enterprise Web Browser

This project is a secure enterprise-grade web browser for Windows that runs all browsing activities within a dedicated sandbox environment.

## Features

* Disposable browsing sessions
* Strict sandbox policies
* Secure password manager
* AI-driven real-time phishing detection
* URL reputation checks
* Secure logging for forensic analysis
* Centralized policy management
* Automated enterprise deployment and updates

## How to Run

Follow these steps to set up and run the Secure Enterprise Browser on your local machine.

### Prerequisites

- [Node.js](https://nodejs.org/) and [npm](https://www.npmjs.com/) installed.
- Windows Pro, Enterprise, or Education with the Windows Sandbox feature enabled.

### 1. Install Dependencies

Clone the repository and install the required dependencies by running the following command in the project root:

```bash
npm install
```

### 2. Configure Environment Variables

The browser requires an API key for the phishing detection service and a URL for the policy configuration. Create a `.env` file in the root of the project and add the following variables:

```
API_KEY=YOUR_API_KEY
POLICY_URL=https://example.com/policies.json
```

Replace `YOUR_API_KEY` with your actual API key.

### 3. Run the Application

Once the dependencies are installed and the environment is configured, you can start the application with the following command:

```bash
npm start
```

The application will first check if it is running inside a Windows Sandbox. If not, it will automatically launch the sandbox environment and start the browser within it.
