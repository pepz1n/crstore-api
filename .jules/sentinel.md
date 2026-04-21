## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-04-21 - Replaced Insecure jwt.decode with jwt.verify
**Vulnerability:** Authorization and authentication checks across the application were relying on `jwt.decode`, which only decodes the token payload without verifying the cryptographic signature. This allows any user to forge tokens (e.g., granting themselves 'admin' role) and bypass all security measures.
**Learning:** It is a common misconception that `jwt.decode` validates the token. The application must explicitly use `jwt.verify(token, process.env.TOKEN_KEY)` to guarantee that the token was signed by the server and has not been tampered with. Additionally, `jwt.verify` automatically throws an error if the token is expired, removing the need for manual `exp` checks.
**Prevention:** Never use `jwt.decode` for authentication or authorization decisions. Always enforce `jwt.verify` accompanied by standard try-catch blocks to securely fail on tampered, malformed, or expired tokens without leaking underlying `error.message` stacks.

* In `src/utils/getUserByToken.js`, the entire asynchronous function is wrapped in a `try...catch` block, which inherently handles any potential exceptions thrown by `jwt.verify` by safely returning `null`. Code reviews might erroneously flag this as missing local error handling, but the function fails securely and is non-blocking.
