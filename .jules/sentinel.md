## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - JWT Signature Bypass Vulnerability
 **Vulnerability:** The application was using `jwt.decode(token)` for authentication and authorization checks across multiple files (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`). This allowed anyone to forge a JWT payload to impersonate users or gain admin privileges, as the token signature was never validated.
 **Learning:** Using `jwt.decode` only parses the token but does not verify its cryptographic signature. This is a critical security vulnerability for any authentication or authorization process.
 **Prevention:** Never use `jwt.decode` for validation. Always use `jwt.verify(token, secret)` and wrap it in a `try...catch` block to handle exceptions like `TokenExpiredError` securely without leaking error details.
