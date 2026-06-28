## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-06-28 - Insecure JWT Validation
**Vulnerability:** Application was using `jwt.decode` instead of `jwt.verify` for authentication middleware, allowing attackers to bypass authentication by forging tokens since the cryptographic signature was not validated.
**Learning:** Developers often confuse decoding a token (which just reads the payload) with verifying a token (which ensures it was signed by a trusted party).
**Prevention:** Always use `jwt.verify` with a secure secret key and wrap it in a `try...catch` block to handle exceptions like `TokenExpiredError` securely.
