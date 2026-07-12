## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-30 - Insecure JWT Decoding
**Vulnerability:** The application used `jwt.decode` without cryptographic verification across multiple authentication middlewares, allowing potential attackers to forge tokens. Also leaked error messages to the client.
**Learning:** Using `jwt.decode` does not verify the signature and should never be used for authentication. Always verify with `jwt.verify` to prevent token forgery.
**Prevention:** Always use `jwt.verify(token, secret)` wrapped in a `try...catch` block to handle exceptions, ensuring cryptographic verification.
