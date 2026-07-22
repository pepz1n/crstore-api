## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Authentication Bypass via jwt.decode
**Vulnerability:** Insecure use of `jwt.decode` instead of `jwt.verify` across authentication middlewares, allowing attackers to forge tokens. Error objects leaked `error.message` to API responses.
**Learning:** Using `jwt.decode` reads claims without verifying cryptographic signatures. Exposing internal error stack traces gives attackers mapping of system internals.
**Prevention:** Always use `jwt.verify` wrapped in a `try...catch` block. Avoid leaking internal error messages in production API responses.
