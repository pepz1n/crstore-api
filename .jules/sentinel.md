## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Prevent Forged Tokens via Proper JWT Verification
**Vulnerability:** Multiple files (`Authenticate.js`, `verifytoken.js`, `getUserByToken.js`, `adminValidator.js`, `deliverValidator.js`) relied on `jwt.decode()` instead of `jwt.verify()` for authentication, which only decodes base64 without validating the signature, leaving endpoints vulnerable to forged JWTs. Exception handling exposed error details.
**Learning:** Developers sometimes confuse decoding with verification when validating JWTs. It's critical to also properly handle verification errors (like `TokenExpiredError`) inside an explicit `try...catch` so the application can safely fail and return properly formatted responses instead of exposing error details to clients.
**Prevention:** Never use `jwt.decode` for validation. Always use `jwt.verify` with a secure key (e.g. `process.env.TOKEN_KEY`), wrapped in a `try...catch` block. Catch explicit errors to handle application flow and fail securely without leaking `err.message` in the response.
