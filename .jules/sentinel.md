## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2025-02-19 - Critical Authentication Bypass using jwt.decode
**Vulnerability:** The application used `jwt.decode` for validating tokens across all authentication middleware (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`). `jwt.decode` only parses the token without verifying the cryptographic signature, allowing an attacker to trivially forge arbitrary JWTs and bypass authentication and authorization controls.
**Learning:** Never use `jwt.decode` for security enforcement. It should only be used to inspect token contents in untrusted contexts or the frontend.
**Prevention:** Always use `jwt.verify` with the correct secret key to enforce signature validation. Wrap `jwt.verify` in a `try...catch` block to securely handle expiration and invalid token errors without crashing or leaking stack traces.
