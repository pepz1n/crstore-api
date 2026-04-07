## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2025-02-23 - Insecure JWT Decoding
**Vulnerability:** Core authentication and authorization middleware used `jwt.decode` instead of `jwt.verify` to read authentication tokens.
**Learning:** `jwt.decode` only parses the payload but DOES NOT verify the cryptographic signature. This allows any user to forge a token (e.g. changing their role to "admin") and bypass all security checks because the server assumes the decoded data is valid.
**Prevention:** NEVER use `jwt.decode` for authentication or authorization logic. Always use `jwt.verify(token, secret)` and wrap it in a `try...catch` block to handle `JsonWebTokenError` and `TokenExpiredError` gracefully without crashing the server.