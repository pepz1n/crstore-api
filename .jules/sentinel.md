## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-07-27 - [Critical] JWT Authentication Bypass via jwt.decode
 **Vulnerability:** The application used jwt.decode() instead of jwt.verify() to validate JWT tokens in authentication middlewares, allowing anyone to bypass authentication by forging tokens without knowing the secret key.
 **Learning:** jwt.decode() only decodes the payload and does not verify the cryptographic signature. It must never be used for auth validation.
 **Prevention:** Always use jwt.verify(token, process.env.TOKEN_KEY) with a try...catch block to validate token authenticity and handle expired/invalid tokens securely.
