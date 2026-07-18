## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-07-18 - [CRITICAL] Fix Insecure JWT Validation (Authentication Bypass)
**Vulnerability:** Widespread use of `jwt.decode` instead of `jwt.verify` allowed attackers to forge JWT tokens and bypass authentication/authorization checks.
**Learning:** `jwt.decode` only decodes the base64 payload and does not verify the cryptographic signature, making it insecure for trusting token claims.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` inside a try/catch block to cryptographically validate JWTs before relying on their claims.
