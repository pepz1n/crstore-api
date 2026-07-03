## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-07-03 - Insecure JWT Decoding (Part 2)
**Vulnerability:** Several utility functions and controllers (like `orderController.js`, `verifytoken.js`, `getUserByToken.js`) used `jwt.decode()` instead of `jwt.verify()` to extract token payloads. This completely bypasses signature verification, allowing attackers to forge arbitrary tokens.
**Learning:** Insecure `jwt.decode` patterns can be pervasive across an entire codebase. While `Authenticate.js` was patched, auxiliary token functions and specific controllers performing implicit authorization still bypassed signature checks.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` for token validation. Reserve `jwt.decode` only for inspection of public claims without security implications, and never base authorization decisions on unverified payload contents. Ensure all token parsing is centralized to avoid unpatched outliers.
