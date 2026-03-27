## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Unverified JWT Tokens
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` to extract user information and roles from authorization tokens in authentication middlewares (`adminValidator`, `deliverValidator`, `Authenticate`, `verifytoken`, `getUserByToken`). This allowed attackers to craft forged JWT tokens and bypass authentication to access privileged resources (e.g., as an `admin`), since `jwt.decode` does not validate the token signature.
**Learning:** It's a common misconception that `jwt.decode` also verifies the token. When relying on JWTs for authorization, always use `jwt.verify` which checks the token's signature against the application's secret key, ensuring the token was issued by the application and hasn't been tampered with.
**Prevention:** Always use `jwt.verify(token, secret)` instead of `jwt.decode` when processing incoming JWTs for authorization. Wrap the call in a `try...catch` block to securely handle `JsonWebTokenError` and `TokenExpiredError` exceptions raised by invalid or expired tokens, preventing application crashes or unhandled error responses.
