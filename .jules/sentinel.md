## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-18 - Missing JWT Signature Verification
**Vulnerability:** The codebase was verifying user identity by reading the token payload using `jwt.decode` rather than validating the cryptographic signature with `jwt.verify`.
**Learning:** This is a classic authentication bypass vulnerability. Without signature verification, an attacker can trivially create forged tokens and gain full unauthorized access (including admin privileges). Also learned that replacing `jwt.decode` with `jwt.verify` requires careful `try...catch` handling as `verify` throws errors for invalid/expired tokens, and that we must map `TokenExpiredError` to existing custom API response types.
**Prevention:** Never use `jwt.decode` for authentication or authorization logic. Always use `jwt.verify(token, secret)` to ensure the token was issued by the application and hasn't been tampered with.
