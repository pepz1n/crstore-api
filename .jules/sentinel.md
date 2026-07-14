## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-07-14 - Widespread Insecure JWT Decoding
**Vulnerability:** Multiple authentication and authorization middlewares used jwt.decode instead of jwt.verify, allowing attackers to forge tokens and bypass security controls without cryptographic validation.
**Learning:** Never trust client-provided JWTs without verifying their signature against a secret key.
**Prevention:** Always use jwt.verify with the appropriate secret key (e.g., process.env.TOKEN_KEY) in authentication logic, wrapped in a try...catch block to handle invalid or expired tokens gracefully without leaking error details.
