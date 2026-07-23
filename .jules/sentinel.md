## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-07-23 - Replaced Insecure jwt.decode with jwt.verify
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` to read JWT tokens, failing to validate cryptographic signatures and allowing potential forgery of authentication and roles. Middleware also leaked internal error messages.
**Learning:** It is a common mistake to use `jwt.decode` for checking JWT contents since it only base64-decodes the payload without validating authenticity, completely nullifying JWT security.
**Prevention:** Always use `jwt.verify(token, secret)` wrapped in a `try...catch` block to handle exceptions, and ensure APIs fail securely without exposing sensitive stack traces or error structures.
