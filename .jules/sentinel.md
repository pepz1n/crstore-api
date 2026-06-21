## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Unverified JWTs allowed Privilege Escalation
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` across multiple critical authentication and authorization middlewares (e.g. `adminValidator.js`, `Authenticate.js`).
**Learning:** `jwt.decode` simply parses the base64url encoded payload without cryptographically verifying the token's signature, allowing attackers to construct custom payloads (like setting `role: "admin"`) and bypass all authorization checks. Always use `jwt.verify` for access control.
**Prevention:** Never rely on `jwt.decode` for trusting the payload. Always use `jwt.verify(token, secret)` and wrap it in a `try/catch` block to handle `TokenExpiredError` and `JsonWebTokenError`.
