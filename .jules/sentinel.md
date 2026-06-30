## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Replaced jwt.decode with jwt.verify and prevented info leakage
**Vulnerability:** Several middleware files (`adminValidator.js`, `deliverValidator.js`) used `jwt.decode(token)` which bypasses cryptographic signature validation, allowing forged tokens to be accepted. Additionally, exception handlers leaked `error.message` directly into the HTTP response.
**Learning:** Using `jwt.decode` is a common mistake when developers intend to extract payload data without realizing it performs no cryptographic validation. Also, catching raw error messages can unintentionally expose sensitive backend implementation details.
**Prevention:** Always use `jwt.verify(token, secret)` for authentication validation. When catching exceptions, use safe, generic fallback messages rather than passing `error.message` to the client. Handle expected errors like `TokenExpiredError` explicitly.
