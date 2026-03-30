## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Authentication Bypass Vulnerability
**Vulnerability:** Multiple utility files (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`) used `jwt.decode()` instead of `jwt.verify()` to validate JWT tokens, allowing anyone to bypass authentication simply by providing a structurally valid, but unverified token.
**Learning:** `jwt.decode()` merely decodes the payload without verifying the cryptographic signature. This means an attacker can simply craft a token with any payload they desire and it would be accepted by the application. In contrast, `jwt.verify()` throws an error if the token's signature does not match or if the token has expired.
**Prevention:** Always use `jwt.verify()` along with the correct secret key instead of `jwt.decode()` to validate and decode JSON Web Tokens securely. Also ensure that you wrap the `jwt.verify()` function call in a `try...catch` block to handle `JsonWebTokenError` and `TokenExpiredError` effectively without crashing the application.
