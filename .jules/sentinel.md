## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - JWT Signature Validation Vulnerability (CWE-287)
**Vulnerability:** Multiple files used `jwt.decode` to validate user sessions and roles. This is insecure as it does not verify the cryptographic signature of the token, allowing attackers to forge tokens and escalate privileges.
**Learning:** The use of `jwt.decode` without subsequent signature verification constitutes a critical Broken Authentication vulnerability.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` inside a `try...catch` block to validate the signature and handle exceptions like `TokenExpiredError` securely.
