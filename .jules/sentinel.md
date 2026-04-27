## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - Fixed Authentication Signature Bypass
**Vulnerability:** The main authentication middleware `src/utils/Authenticate.js` was using `jwt.decode` instead of `jwt.verify` to extract user details from tokens. This means anyone could forge a token and bypass the authentication check, as the signature was not validated.
**Learning:** `jwt.decode` only base64 decodes the payload without validating the cryptographic signature. Many of the core authentication wrappers in the codebase mistakenly use `jwt.decode`.
**Prevention:** Always use `jwt.verify` wrapped in an explicit `try...catch` block to handle both token validation errors (e.g. forged signatures) and token expiration (`TokenExpiredError`).
