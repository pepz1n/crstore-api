## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-08-12 - JWT Signature Validation Bypass
**Vulnerability:** The application used `jwt.decode(token)` to validate tokens and authorize user access. `jwt.decode` does not verify the cryptographic signature, allowing an attacker to craft forged tokens and bypass authentication or escalate privileges to admin.
**Learning:** Developers often confuse `jwt.decode` with `jwt.verify`. `jwt.decode` merely parses the token payload, which can be modified by anyone.
**Prevention:** Never use `jwt.decode` for authentication or authorization validation. Always use `jwt.verify(token, secret)` and handle possible exceptions (e.g., `JsonWebTokenError`, `TokenExpiredError`).
