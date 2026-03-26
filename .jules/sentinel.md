## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Replaced `jwt.decode` with `jwt.verify` for JWT authentication
**Vulnerability:** JWT authentication was vulnerable to bypass because it was using `jwt.decode`, which parses token payload without verifying its signature. Attackers could trivially craft malicious tokens.
**Learning:** `jwt.decode` only decodes the payload, while `jwt.verify` both decodes the payload AND verifies the signature with the secret key and optionally checks expiration (`exp`). It's important to differentiate the two.
**Prevention:** Always verify token authenticity using `jwt.verify(token, secret)` and handle the potential exceptions (`JsonWebTokenError`, `TokenExpiredError`, etc.) properly in a `try...catch` block.
