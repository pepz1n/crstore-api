## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Fixed Critical Authentication Bypass in JWT Verification
**Vulnerability:** The application was using `jwt.decode` in `src/utils/getUserByToken.js` to parse tokens from users. `jwt.decode` merely decodes the payload without verifying the cryptographic signature, allowing an attacker to spoof any `userId` in the payload and bypass authentication entirely without knowing the `TOKEN_KEY` secret.
**Learning:** Developers sometimes confuse decoding a token with verifying it, relying on external checks instead of cryptographically proving the token was signed by the server.
**Prevention:** Always use `jwt.verify(token, secret)` instead of `jwt.decode(token)` when consuming JWTs for authentication and authorization. Additionally, always wrap `jwt.verify` in a `try/catch` block since it throws an error on invalid or expired tokens, preventing unhandled exceptions that could lead to Denial of Service or application crashes.
