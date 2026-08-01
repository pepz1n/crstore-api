## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2023-10-24 - JWT Signature Validation
**Vulnerability:** JWTs were verified using `jwt.decode` instead of `jwt.verify`, which does not validate the cryptographic signature.
**Learning:** Insecure JWT decoding allows token forgery. Explicit inner `try...catch` is needed for proper error handling.
**Prevention:** Always use `jwt.verify` with the secret key to ensure tokens are securely signed.
