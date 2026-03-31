## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-03-31 - Replaced jwt.decode with jwt.verify
**Vulnerability:** Widespread use of `jwt.decode` instead of `jwt.verify` across authentication and authorization middlewares, allowing cryptographic signature verification bypass.
**Learning:** Relying on `jwt.decode` evaluates only the unverified payload, permitting forged tokens to successfully authenticate or impersonate users.
**Prevention:** Always use `jwt.verify` along with the secret key to ensure the token's integrity and authenticity, and handle verification exceptions correctly.
