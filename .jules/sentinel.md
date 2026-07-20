## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - [Insecure JWT Decode]
**Vulnerability:** Widespread insecure use of `jwt.decode` instead of `jwt.verify` for authentication and authorization validation, allowing forged tokens to bypass security.
**Learning:** Using `jwt.decode` without signature verification does not confirm the token's validity or origin, making the application vulnerable to forged tokens.
**Prevention:** Always use `jwt.verify` with the correct secret key to validate JWT signatures and handle exceptions explicitly.
