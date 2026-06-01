## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Verification Bypass
**Vulnerability:** Several authentication middleware functions (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, etc.) used `jwt.decode` instead of `jwt.verify` to extract token payloads.
**Learning:** `jwt.decode` only parses the token payload and does NOT verify the cryptographic signature. This allows any attacker to forge a token, specify arbitrary roles (like admin), and bypass authentication/authorization completely.
**Prevention:** Never use `jwt.decode` for authorization or authentication. Always use `jwt.verify` along with a secure environment secret.
