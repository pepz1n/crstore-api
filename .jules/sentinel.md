## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - JWT Verification Bypass
**Vulnerability:** Multiple utility files and middlewares were using `jwt.decode(token)` instead of `jwt.verify(token, process.env.TOKEN_KEY)`. This means the application was blindly trusting the payload of tokens without checking their cryptographic signatures, leading to authentication and authorization bypass.
**Learning:** `jwt.decode` only base64 decodes the payload, while `jwt.verify` checks both the signature (using a secret key) and standard claims like expiration (`exp`). Many files duplicated logic for expiration checks and null checks that `jwt.verify` handles securely out-of-the-box by throwing specific exceptions.
**Prevention:** Never use `jwt.decode` for authentication or authorization validation. Always use `jwt.verify` wrapped in a `try/catch` block to handle `JsonWebTokenError` and `TokenExpiredError`.
