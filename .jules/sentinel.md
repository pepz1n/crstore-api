## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-25 - JWT Signature Bypass
**Vulnerability:** The application used `jwt.decode(token)` in middleware and utility functions to authorize users and admins instead of `jwt.verify(token, process.env.TOKEN_KEY)`. This means the cryptographic signature of the token was never validated.
**Learning:** `jwt.decode` merely parses the token payload without verifying its authenticity, allowing an attacker to trivially forge a JWT to gain unauthorized access or elevate privileges to "admin". Also, using `jwt.verify` changes expected control flow because it throws errors for invalid/expired tokens, requiring manual handling of `TokenExpiredError` in the catch block to preserve original API responses.
**Prevention:** Never use `jwt.decode` for authentication or authorization validation. Always use `jwt.verify` with the corresponding secret key to protect against forged tokens.
