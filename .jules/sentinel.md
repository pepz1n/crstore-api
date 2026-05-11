## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-11 - jwt.decode Misuse

**Vulnerability:** The codebase was misusing `jwt.decode` for verifying tokens (e.g., in `Authenticate.js`, `verifytoken.js`, `getUserByToken.js`), completely skipping cryptographic signature verification. This meant any user could forge a token and bypass authentication.
**Learning:** In projects using JWTs, `jwt.decode` is dangerous when used for auth because it does not verify signatures. Furthermore, replacing it with `jwt.verify` requires catching unhandled exceptions like `JsonWebTokenError` and `TokenExpiredError` to preserve existing API responses and prevent crashes.
**Prevention:** Always enforce the use of `jwt.verify(token, secret)` over `jwt.decode(token)` for any security context. Add linters or rules to flag `jwt.decode` usage in production code.
