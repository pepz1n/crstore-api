## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Critical JWT Signature Bypass via jwt.decode()
**Vulnerability:** Multiple core authentication/authorization middleware files (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`) were using `jwt.decode(token)` instead of `jwt.verify(token, secret)` to extract user information and perform access control.
**Learning:** `jwt.decode` only base64 decodes the payload without verifying the cryptographic signature. This allows any user to forge a JWT with arbitrary claims (e.g., `role: "admin"`) and bypass all authentication and authorization checks. Also, `jwt.decode` does not validate expiration automatically, leading to manual, error-prone expiration checks.
**Prevention:** Never use `jwt.decode` for authorization or authentication decisions. Always use `jwt.verify` with a secure, server-side secret key. Ensure that `jwt.verify` is wrapped in a `try...catch` block to handle `JsonWebTokenError` (invalid signature) and `TokenExpiredError` securely.
