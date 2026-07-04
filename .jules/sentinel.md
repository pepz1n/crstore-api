## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-15 - [Insecure JWT Decode and Error Leaking]
**Vulnerability:** Multiple middlewares (`adminValidator`, `deliverValidator`, `Authenticate`) were using `jwt.decode` which bypasses cryptographic signature verification, allowing token forgery. Also, some generic catch blocks were leaking `error.message` in the HTTP response (`data: error.message`), risking sensitive information disclosure.
**Learning:** `jwt.decode` should never be used for auth validation. Local error handling with `try...catch` around `jwt.verify` should be used to handle specific token errors like `TokenExpiredError` while avoiding leaking underlying exception details to clients.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` inside a `try...catch` block. Ensure response bodies never expose unhandled error properties or stack details directly.
