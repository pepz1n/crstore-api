## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Fixed Insecure JWT Verification
**Vulnerability:** The application was insecurely using `jwt.decode` instead of `jwt.verify` to validate authorization tokens, potentially allowing attackers to forge tokens.
**Learning:** `jwt.decode` merely decodes the payload without validating the signature, bypassing authentication completely if not paired with `jwt.verify`.
**Prevention:** Always use `jwt.verify` with the correct secret key (`process.env.TOKEN_KEY`) to ensure cryptographic integrity. Wrap the verify call in a try-catch block to securely handle signature and expiration errors.
