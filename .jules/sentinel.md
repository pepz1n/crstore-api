## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Authentication Bypass Vulnerability
**Vulnerability:** Used `jwt.decode` instead of `jwt.verify` for authentication and authorization logic across multiple files (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`). `jwt.decode` does not verify the cryptographic signature, allowing an attacker to forge tokens (e.g., set `role: "admin"`) and bypass authentication/authorization completely.
**Learning:** A common mistake in Node.js apps using the `jsonwebtoken` library is confusing decoding (which is transparent) with verification (which is cryptographically secure). Manual expiration checks are also an indicator of this anti-pattern, since `jwt.verify` checks expiration automatically.
**Prevention:** Always use `jwt.verify(token, secret)` wrapped in a `try...catch` block to validate tokens. Never trust a decoded token payload without signature verification in an authentication context.
