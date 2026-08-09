## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-08-09 - [Insecure JWT Validation]
**Vulnerability:** The application was using `jwt.decode` to extract and validate tokens instead of `jwt.verify` in multiple middlewares and utilities (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`). `jwt.decode` does not verify the cryptographic signature of the token, allowing an attacker to forge a token with an arbitrary payload and bypass authentication and authorization checks.
**Learning:** Using `jwt.decode` for authentication or authorization validation is insecure because it does not verify the cryptographic signature.
**Prevention:** Never use `jwt.decode` for authentication or authorization validation. Always use `jwt.verify` with the correct secret key (`process.env.TOKEN_KEY`) to prevent forged tokens, and handle exceptions like `JsonWebTokenError` or `TokenExpiredError` appropriately.
