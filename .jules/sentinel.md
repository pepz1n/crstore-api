## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - Overly Permissive CORS Reflection
**Vulnerability:** The CORS configuration dynamically reflected any origin while allowing credentials, creating a critical CSRF risk.
**Learning:** Dynamic origin reflection with `credentials: true` effectively bypasses browser CORS protections for authenticated requests.
**Prevention:** Use an explicit allowlist (e.g., from environment variables) for allowed origins when credentials are required.
