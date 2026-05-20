## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - JWT Authentication Bypass via Insecure Decoding

**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` to validate authorization tokens across multiple utility files (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, and `getUserByToken.js`). Since `jwt.decode` only parses the payload without cryptographically verifying its signature, attackers could forge their own JWTs with arbitrary roles (like "admin") and user IDs, completely bypassing authentication and authorization.

**Learning:** Relying on payload contents via `jwt.decode` for access control checks without verifying the token signature using the secret key (`process.env.TOKEN_KEY`) is a critical security vulnerability that allows forged tokens. Even if expiration claims are checked manually, it means nothing if the signature is ignored.

**Prevention:** Always use `jwt.verify(token, secret)` instead of `jwt.decode(token)` for access control and authentication checks to ensure the token was genuinely issued by the application and its payload has not been tampered with. Additionally, `jwt.verify` must be wrapped in `try...catch` blocks as it throws exceptions on invalid or expired tokens (e.g. `TokenExpiredError`).
