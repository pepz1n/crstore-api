## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-30 - Fix Forgeable JWT Authorization Bypass
**Vulnerability:** Critical authorization bypass across the entire API. The application used `jwt.decode(token)` in middleware (`Authenticate.js`, `adminValidator.js`, `deliverValidator.js`, `verifytoken.js`, `getUserByToken.js`) to parse and extract user roles and IDs instead of `jwt.verify(token, secret)`. This meant any user could forge a JWT payload with an `admin` role and bypass security checks since the token's cryptographic signature was never verified.
**Learning:** `jwt.decode` only decodes the base64url payload. It never verifies the signature. It should never be used for trust decisions.
**Prevention:** Always use `jwt.verify(token, secretKey)` for authentication and authorization checks. Also, `jwt.verify` inherently checks the `exp` claim, making manual expiration validation redundant. Ensure exception handling for `jwt.verify` gracefully handles invalid tokens and `TokenExpiredError` without leaking error details.
