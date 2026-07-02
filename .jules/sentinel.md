## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-07-02 - [Fix Insecure JWT Validation in Middleware]
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` in authentication middlewares, allowing attackers to bypass authentication by forging tokens without a valid signature. Additionally, the middlewares leaked detailed error messages on failure.
**Learning:** `jwt.decode` does not check the token's cryptographic signature. Always ensure that `jwt.verify` is used for authentication or authorization logic.
**Prevention:** Use `jwt.verify(token, secret)` and wrap it in a `try/catch` block to handle validation errors safely without exposing error details to the client.
