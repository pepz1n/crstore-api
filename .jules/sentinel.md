## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Signature Verification Bypass
**Vulnerability:** Core authentication logic was using `jwt.decode()` instead of `jwt.verify()` for validation, allowing anyone to forge a token with a tampered payload, bypassing signature verification entirely.
**Learning:** `jwt.decode` only parses the token without verifying the cryptographic signature. Unhandled errors from `jwt.verify` (like `TokenExpiredError`) can crash the application if not explicitly caught.
**Prevention:** Always use `jwt.verify` with `process.env.TOKEN_KEY` for auth checks and wrap it in a `try...catch` block to securely handle expired or invalid tokens.
