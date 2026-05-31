## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-05-31 - Insecure JWT Decoding
**Vulnerability:** The application was using `jwt.decode(token)` without `jwt.verify` across multiple authentication and authorization middlewares (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`). This allows an attacker to forge tokens (e.g., set `role: 'admin'`) because the cryptographic signature is never validated.
**Learning:** Relying solely on token parsing (`jwt.decode`) is a critical security flaw; tokens must always have their signature mathematically verified using a secret key.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` wrapped in a `try...catch` block for authentication mechanisms to ensure data integrity and authenticity before granting access.
