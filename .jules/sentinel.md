## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-04-09 - Critical Authentication Bypass due to Unverified JWTs
**Vulnerability:** The application used `jwt.decode()` instead of `jwt.verify()` in the main authentication middleware (`src/utils/Authenticate.js`) to parse and read values from the token (like `userId` and `exp`). This means the cryptographic signature of the JWT was not checked, allowing attackers to trivially forge tokens and impersonate any user.
**Learning:** Developers sometimes confuse `jwt.decode` (which only base64 decodes the payload) with `jwt.verify` (which cryptographically validates the token). This creates a massive authentication bypass while appearing functional during testing. `jwt.decode()` should almost never be used in server-side authentication flows.
**Prevention:** Always use `jwt.verify(token, secret)` for authentication or authorization logic. Ensure that JWT verification logic is wrapped in `try...catch` blocks to gracefully handle `JsonWebTokenError` and `TokenExpiredError`.
