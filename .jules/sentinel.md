## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-28 - Restrictive CORS Configuration
**Vulnerability:** Overly permissive CORS configuration reflecting all origins dynamically while using `credentials: true`.
**Learning:** Returning `callback(null, true)` in the CORS `origin` function allows any site to perform credentialed requests against the API, defeating the same-origin policy and leading to CSRF risks.
**Prevention:** Always restrict CORS `origin` to specific trusted domains using environment variables or hardcoded arrays, or simply set it to `false` if unknown, especially when `credentials: true` is enabled.
