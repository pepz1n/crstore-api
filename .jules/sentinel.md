## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2026-06-09 - JWT Signature Validation Bypass
**Vulnerability:** Authentication and authorization middlewares used `jwt.decode` instead of `jwt.verify`, completely bypassing cryptographic signature validation and allowing attackers to forge tokens with arbitrary roles (e.g., admin).
**Learning:** `jwt.decode` only decodes the base64 payload and does not check the signature, making it insecure for access control. When switching to `jwt.verify`, explicit `try...catch` blocks are required to handle exceptions for invalid or expired tokens gracefully without crashing.
**Prevention:** Never use `jwt.decode` for authentication. Always use `jwt.verify(token, secret)` inside a `try...catch` block.
