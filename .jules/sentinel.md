## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-06-14 - Replace jwt.decode with jwt.verify for secure authentication
**Vulnerability:** The application uses `jwt.decode` in middleware validators, which does not verify the cryptographic signature of the token, allowing attackers to forge tokens and bypass authentication/authorization. Additionally, error details (`error.message`) are leaked to the client.
**Learning:** Using `jwt.decode` is insecure for authentication checks because it only parses the token without validating its authenticity. Unhandled exceptions in `jwt.verify` must be explicitly caught to prevent server crashes, and error messages should be sanitized.
**Prevention:** Always use `jwt.verify` with the secret key (`process.env.TOKEN_KEY`) to ensure tokens are legitimately signed by the server. Implement secure error handling that does not expose internal stack traces or error objects.
