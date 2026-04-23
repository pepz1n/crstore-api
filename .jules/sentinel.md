## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-04-23 - Critical JWT Authentication Bypass
**Vulnerability:** The application used `jwt.decode` in several middleware files (`Authenticate.js`, `adminValidator.js`, `deliverValidator.js`, `verifytoken.js`, `getUserByToken.js`) to parse user tokens without verifying the cryptographic signature. This is a critical security vulnerability that allows an attacker to forge JWT tokens and fully bypass authentication and authorization layers.
**Learning:** `jwt.decode` should NEVER be used for verifying token validity. Furthermore, when replacing it with `jwt.verify`, one must be careful with error handling: `jwt.verify` throws exceptions on malformed or expired tokens, which will crash an unhandled Express server or disrupt the API's custom error response contract (such as `{ type: 'expired' }`).
**Prevention:** Always use `jwt.verify(token, secret)` and wrap the invocation in a `try...catch` block. Catch `TokenExpiredError` specifically to preserve existing application flow, and avoid exposing generic `error.message` strings directly to the client to prevent stack trace/implementation leakage.
