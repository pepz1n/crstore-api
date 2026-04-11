## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-04-11 - Replaced jwt.decode with jwt.verify for Authorization
**Vulnerability:** The codebase consistently used `jwt.decode` to extract the user ID and role for authorization and authentication checks. `jwt.decode` does not verify the cryptographic signature of the token, allowing an attacker to bypass authentication by forging an unsigned token with an arbitrary payload.
**Learning:** Incomplete understanding of JWT libraries can lead to critical authorization bypasses. Developers often confuse `jwt.decode` (payload extraction only) with `jwt.verify` (signature validation + payload extraction).
**Prevention:** Never use `jwt.decode` for authentication or authorization decisions. Always enforce the use of `jwt.verify` with the application's secret key, and implement explicit `try...catch` blocks to handle invalid or expired tokens properly.
