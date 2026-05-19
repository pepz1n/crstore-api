## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Authentication Signature Bypass
**Vulnerability:** Multiple files (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`) used `jwt.decode()` instead of `jwt.verify()` for authenticating requests and extracting user roles. `jwt.decode()` merely decodes the base64 payload without validating the cryptographic signature, allowing an attacker to forge tokens (e.g. changing their role to "admin") and bypass authentication/authorization entirely.
**Learning:** It's a common misconception that reading a JWT payload is sufficient for authentication. Because JWT payloads are just base64 encoded JSON, they must always be verified with the secret key to ensure integrity.
**Prevention:** Never use `jwt.decode` for access control decisions. Always use `jwt.verify(token, secret)` and wrap it in a `try...catch` block to handle exceptions like `TokenExpiredError` securely without crashing or leaking stack traces.
