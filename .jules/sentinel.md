## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-18 - [CRITICAL] Fix JWT Verification Bypass Vulnerability
**Vulnerability:** The application was using `jwt.decode` across multiple middlewares (`Authenticate`, `adminValidator`, `deliverValidator`, `verifytoken`) and utilities (`getUserByToken`). `jwt.decode` only base64 decodes the payload and does not cryptographically verify the signature, allowing attackers to forge tokens with arbitrary roles and bypass authentication completely. Additionally, error details were leaked to the client response.
**Learning:** Never rely on `jwt.decode` for authorization or authentication. It does not verify authenticity. Furthermore, avoid exposing raw error messages or stack traces (e.g., `error.message`) in production environments to avoid leaking sensitive internal details.
**Prevention:** Always use `jwt.verify` with the correct secret key to validate tokens. Ensure exceptions (like expired or invalid signatures) are properly caught and handled securely without leaking detailed error information to the client.
