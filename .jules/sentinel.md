## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-06-22 - Fixed Permissive CORS Misconfiguration
**Vulnerability:** The application's CORS configuration used a dynamic callback returning `true` for all origins while also setting `credentials: true`. This allowed any origin to make authenticated cross-origin requests, bypassing CORS protections against CSRF and cross-origin data exfiltration.
**Learning:** Developers sometimes use dynamic wildcard logic to avoid dealing with CORS errors during development, inadvertently pushing it to production and exposing the app to serious CSRF vulnerabilities.
**Prevention:** Explicitly restrict allowed origins using a configured environment variable (e.g., `ALLOWED_ORIGINS`). Never use dynamic reflection to allow all origins when `credentials: true` is enabled.
