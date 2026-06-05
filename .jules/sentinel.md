## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-18 - [JWT Signature Verification Bypass]
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` in authentication middlewares, allowing attackers to forge JWT tokens and bypass authentication/authorization by simply providing a valid payload without needing the secret key.
**Learning:** `jwt.decode` does not verify the cryptographic signature of the token and is unsafe for authentication checks.
**Prevention:** Always use `jwt.verify` with the corresponding secret key (e.g., `process.env.TOKEN_KEY`) to ensure token integrity and authenticity.
