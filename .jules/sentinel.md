## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-05-12 - Critical: Forged JWTs due to jwt.decode (Signature bypass)
**Vulnerability:** The application used `jwt.decode` instead of `jwt.verify` to extract user information and roles from JWTs for authentication and authorization across multiple middleware functions.
**Learning:** Using `jwt.decode` does not validate the cryptographic signature of the token, allowing an attacker to craft a forged token with elevated privileges or another user's ID, resulting in full authentication bypass and privilege escalation.
**Prevention:** Always use `jwt.verify` with the correct secret (`process.env.TOKEN_KEY`) to ensure the token was issued by the trusted server and hasn't been tampered with. Be sure to wrap the verification in a try...catch block to handle expiration and invalid signatures appropriately.
