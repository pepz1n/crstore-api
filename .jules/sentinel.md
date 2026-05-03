## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-05-03 - Insecure JWT Decoding
**Vulnerability:** `jwt.decode` was used for authentication instead of `jwt.verify`, completely bypassing the signature check.
**Learning:** In a codebase using JSON Web Tokens, developers might incorrectly use `jwt.decode` to extract the payload without validating its authenticity, allowing forged tokens to act as any user or role.
**Prevention:** Always use `jwt.verify` with a secret key to validate tokens securely. Add explicit checks for expiration using `TokenExpiredError` to handle token lifecycles.
