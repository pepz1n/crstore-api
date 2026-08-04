## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-08-04 - Fix Critical Authentication Bypass in JWT verification
**Vulnerability:** The application used jwt.decode which decodes the payload without verifying the cryptographic signature, allowing attackers to bypass authentication by forging tokens.
**Learning:** Always use jwt.verify with the secret key instead of jwt.decode for authentication to prevent forged tokens.
**Prevention:** Replace all usages of jwt.decode with jwt.verify and handle expiration properly using try-catch blocks.
