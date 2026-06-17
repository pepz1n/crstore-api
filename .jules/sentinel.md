## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-06-17 - Secure CORS Configuration
**Vulnerability:** The CORS configuration dynamically reflected all origins (`callback(null, true)`) while setting `credentials: true`. This allows Cross-Site Request Forgery (CSRF) and unauthorized Cross-Origin Resource Sharing.
**Learning:** Returning `true` for all origins with `credentials: true` defeats the purpose of CORS and exposes the application to attacks from malicious sites that can make authenticated requests.
**Prevention:** Always restrict allowed origins using environment variables (e.g., `process.env.ALLOWED_ORIGINS`) and fail securely (e.g., returning `false`) if no origins are configured.
