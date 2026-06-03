## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-06-03 - Authentication Bypass via jwt.decode
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` to read JWT tokens, allowing an attacker to forge tokens without a valid cryptographic signature and bypass authentication/authorization.
**Learning:** `jwt.decode` only parses the token payload and does not verify its authenticity. It should never be used for security checks.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` to ensure the token was signed with the correct secret and is valid/not expired. Handle potential validation errors explicitly (e.g., `TokenExpiredError`).
