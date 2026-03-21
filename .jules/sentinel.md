## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Missing JWT Signature Verification
**Vulnerability:** Used `jwt.decode()` instead of `jwt.verify()` across authentication middlewares, allowing attackers to forge arbitrary tokens and bypass authentication entirely.
**Learning:** Developers sometimes confuse `jwt.decode` (which only parses the payload) with `jwt.verify` (which cryptographically validates the token against tampering).
**Prevention:** Always use `jwt.verify(token, secret)` when receiving and validating tokens from untrusted sources; reserve `jwt.decode` only for inspecting tokens you already trust or will verify later.
