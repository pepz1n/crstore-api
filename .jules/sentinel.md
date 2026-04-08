## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-14 - JWT Signature Validation Bypass
 **Vulnerability:** The application was using `jwt.decode(token)` for authorization and authentication checks across multiple middleware (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`) and utilities (`getUserByToken.js`). This allowed users to bypass authentication completely by forging JWTs, since `jwt.decode` only decodes the payload without verifying the cryptographic signature.
 **Learning:** In Node.js applications using `jsonwebtoken`, never use `jwt.decode` for access control or authentication validations. Since standard `node -c` fails on ES modules, we successfully used `acorn` for syntax verification on individual files before testing.
 **Prevention:** Always use `jwt.verify(token, secret)` instead of `jwt.decode` and wrap the call in a `try...catch` block to securely handle signature mismatches and expired tokens (`TokenExpiredError` or `JsonWebTokenError`).
