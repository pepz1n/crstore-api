## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - JWT Authentication Bypass
**Vulnerability:** The codebase was using `jwt.decode(token)` instead of `jwt.verify(token, process.env.TOKEN_KEY)` to extract the payload for authentication and authorization. This allowed attackers to craft and sign arbitrary JWT tokens to completely bypass authentication and assume any role or user ID.
**Learning:** `jwt.decode()` does not verify the signature and should never be used for authentication. Using it exposes the application to critical authentication bypass and privilege escalation vulnerabilities.
**Prevention:** Always use `jwt.verify(token, secret)` to properly validate both the token's payload and its cryptographically signed integrity before trusting any claims.
