## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - [Forged JWTs due to jwt.decode Usage]
**Vulnerability:** Several authentication and authorization middlewares (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`) were using `jwt.decode()` without verifying the cryptographic signature. This allows attackers to forge JWT tokens and bypass authentication or authorization checks.
**Learning:** Developers sometimes use `jwt.decode()` thinking it securely validates the token, but it only decodes the payload without cryptographic verification. Also, the application uses custom responses for token expiration that needed to be preserved when moving to `jwt.verify()`.
**Prevention:** Always use `jwt.verify()` with the corresponding secret key (`process.env.TOKEN_KEY`) to ensure the token is authentic and has not been tampered with. Additionally, wrap `jwt.verify()` in a `try...catch` block to handle `JsonWebTokenError` and `TokenExpiredError` securely.
