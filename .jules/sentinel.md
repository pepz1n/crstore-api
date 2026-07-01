## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-30 - [Fix Auth Bypass with jwt.verify]
**Vulnerability:** Insecure JWT validation using `jwt.decode` in `src/utils/Authenticate.js`, allowing attackers to forge tokens and bypass authentication since the cryptographic signature is not validated.
**Learning:** `jwt.decode` only parses the token payload and must never be used for security checks. Even if expiration checks are done manually, a forged token with an artificial future expiration would bypass them.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` which cryptographically validates the token against the secret key and automatically checks expiration.
