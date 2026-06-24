## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Fixed Insecure JWT Decoding (Critical Auth Bypass)
**Vulnerability:** The application used `jwt.decode(token)` in all authentication checks (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`) instead of verifying the token signature. This allowed complete authentication and authorization bypass by anyone able to forge a token with an altered payload (e.g., setting role to admin).
**Learning:** `jwt.decode` blindly decodes the payload without any cryptographic verification. It is a common mistake for developers who assume decode also validates the signature.
**Prevention:** Always use `jwt.verify(token, secret)` for authentication. Additionally, always wrap `jwt.verify` in a try-catch block to handle `JsonWebTokenError` and `TokenExpiredError` securely to prevent application crashes and provide proper API responses.
