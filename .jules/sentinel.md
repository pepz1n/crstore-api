## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Authentication Bypass via jwt.decode
**Vulnerability:** Multiple utility files (`Authenticate.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`, `verifytoken.js`) were using `jwt.decode` instead of `jwt.verify` to validate tokens.
**Learning:** `jwt.decode` only base64url decodes the payload, but it does NOT verify the cryptographic signature. This allows attackers to forge tokens with arbitrary roles and user IDs to completely bypass authentication and authorization.
**Prevention:** Never use `jwt.decode` for authentication or authorization validation. Always use `jwt.verify` with a secure secret key (like `process.env.TOKEN_KEY`) to ensure the token was issued by a trusted party and has not been tampered with.
