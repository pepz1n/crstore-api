## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-06-27 - Auth Bypass via Insecure JWT Validation
**Vulnerability:** Several authentication and authorization middlewares were using jwt.decode to extract user data from the JWT without validating its signature, allowing forged tokens to bypass access controls.
**Learning:** Developers often confuse jwt.decode with jwt.verify, incorrectly assuming that parsing the token implies validation.
**Prevention:** Always use jwt.verify with the appropriate secret key to both decode and validate the cryptographic signature in a single, secure step.
