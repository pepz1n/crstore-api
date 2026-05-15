## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Restrict Permissive CORS
**Vulnerability:** The CORS configuration in `src/server.js` was overly permissive, dynamically reflecting any origin back to the client (`callback(null, true)`), which is a significant security risk when `credentials: true` is enabled, as it makes the application vulnerable to Cross-Site Request Forgery (CSRF).
**Learning:** Developers often set overly permissive CORS rules during development to avoid errors without considering the security implications, particularly when cookies or authentication headers are involved.
**Prevention:** Always restrict allowed origins explicitly using environment variables (e.g., `process.env.ALLOWED_ORIGINS`) and default to secure behaviors like `false` rather than universally allowing access.
