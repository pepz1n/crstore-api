## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Fixed Insecure CORS Configuration
**Vulnerability:** The CORS configuration used a dynamic function to reflect any origin back with `credentials: true`, allowing cross-origin requests from anywhere to succeed and send credentials, risking CSRF.
**Learning:** Using `origin: function (origin, callback) { callback(null, true) }` essentially disables CORS protections.
**Prevention:** Restrict allowed origins securely using environment variables or a static false list to prevent CSRF.
