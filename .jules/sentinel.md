## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-07-17 - [Insecure JWT Validation]
**Vulnerability:** Widespread use of `jwt.decode` without signature verification in middleware (Authenticate.js, adminValidator.js, deliverValidator.js, verifytoken.js, getUserByToken.js), which could allow forged JWTs to bypass authentication.
**Learning:** `jwt.decode` returns the decoded payload without verifying if the signature is valid. Using it for authorization allows attackers to create forged tokens with elevated privileges.
**Prevention:** Always use `jwt.verify(token, secret)` instead of `jwt.decode` to ensure token integrity and authenticity.
