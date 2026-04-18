## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Unverified JWT Authentication
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` for authentication and authorization. `jwt.decode` only parses the token payload without validating the cryptographic signature or expiration, allowing attackers to forge tokens and bypass authentication checks.
**Learning:** It is a common misconception that `jwt.decode` provides secure token validation. For any authentication or authorization, the signature must be verified to ensure the token was issued by the trusted server.
**Prevention:** Always use `jwt.verify` with the correct secret key (`process.env.TOKEN_KEY`) to securely validate tokens, and wrap it in a `try...catch` block to handle invalid or expired tokens gracefully.
