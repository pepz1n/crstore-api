## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-27 - Fixed Mass Assignment in Users Controller
**Vulnerability:** Arbitrary user input allowed malicious updates to sensitive model properties like `role` and `passwordHash` during registration and update processes.
**Learning:** Destructuring user input directly into model creation/update functions without filtering is a severe mass assignment risk.
**Prevention:** Always implement a strict allowlist of modifiable fields or explicitly extract only the required parameters before interacting with the database.
