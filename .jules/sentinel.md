## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Replaced Insecure JWT Decoding
**Vulnerability:** Authorization middleware across the app was using `jwt.decode` instead of `jwt.verify`. `jwt.decode` does not validate the signature, meaning any user could forge a token with a tampered payload (like `role: 'admin'`) and access restricted endpoints.
**Learning:** Developers often confuse decoding a base64 payload (`jwt.decode`) with cryptographically validating it (`jwt.verify`). Using `jwt.decode` on a server for authentication creates a critical authorization bypass vulnerability.
**Prevention:** Always use `jwt.verify` wrapped in a `try...catch` block (to handle `JsonWebTokenError` and `TokenExpiredError`) on the server side when checking if a user is authenticated or authorized. Only use `jwt.decode` on the client side when purely reading payload contents.
