## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-14 - Broken JWT Verification

**Vulnerability:** Found `jwt.decode` used for token verification instead of `jwt.verify` in `getUserByToken.js`, `adminValidator.js`, and `deliverValidator.js`. This allows anyone to forge an "admin" token by simply creating a JWT with `{"role": "admin"}` without knowing the secret key.
**Learning:** `jwt.decode` only reads the payload and does not validate the cryptographic signature. This completely bypasses authentication and authorization checks.
**Prevention:** Always use `jwt.verify` with a secure secret key to validate tokens. Never use `jwt.decode` for authorization.
