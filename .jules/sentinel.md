## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-10-24 - Critical Usage of jwt.decode over jwt.verify
**Vulnerability:** The application was using `jwt.decode` extensively across multiple authentication and authorization modules instead of `jwt.verify`. This allows attackers to trivially forge tokens and bypass all authorization checks, as `jwt.decode` does not check the cryptographic signature of the JWT.
**Learning:** Developers often confuse the purpose of `jwt.decode` (which only parses the payload) with `jwt.verify` (which cryptographically validates the token). When migrating to `jwt.verify`, manual `exp` checks are no longer needed, but unhandled signature mismatch or expiry exceptions can crash the server if not properly wrapped in a `try...catch` block.
**Prevention:** Never use `jwt.decode` for authentication checks. Always enforce `jwt.verify` wrapped in explicit error-handling logic to preserve API responses for standard `TokenExpiredError`s without leaking parsing exceptions to the client.
