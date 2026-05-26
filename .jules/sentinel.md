## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-05-26 - Secure CORS Configuration
**Vulnerability:** The application was using a highly permissive CORS configuration dynamically echoing back any origin, combined with `credentials: true`. This setup effectively bypasses Same-Origin Policy, enabling Cross-Site Request Forgery (CSRF) and exposing authenticated sessions to malicious cross-origin requests.
**Learning:** Developers often implement overly permissive CORS policies (like returning `true` for any origin) during early development to avoid frontend-backend connectivity issues, but forget to restrict it before moving to production.
**Prevention:** Never use dynamic reflection of any origin when `credentials: true` is enabled. Always configure CORS using a strict allowlist of known origins, utilizing environment variables (e.g., `process.env.ALLOWED_ORIGINS`) and defaulting to securely restricted access (e.g., `false`).
