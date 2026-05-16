## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Unverified JWT Authentication Bypass (jwt.decode)
**Vulnerability:** Multiple authentication/authorization middlewares (e.g., `Authenticate.js`, `adminValidator.js`) were using `jwt.decode(token)` instead of `jwt.verify(token, secret)` to extract user roles and IDs. This allows an attacker to forge tokens without needing the secret key, completely bypassing authentication.
**Learning:** `jwt.decode` only parses the payload; it does not validate the cryptographic signature. It must never be used for making access control decisions.
**Prevention:** Always use `jwt.verify(token, secret)` in authorization/authentication middleware to ensure tokens are securely signed and have not been tampered with.
