## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2026-08-02 - Fixed Insecure JWT Validation
**Vulnerability:** JWT tokens were validated using jwt.decode instead of jwt.verify, making it possible for forged tokens to pass authentication checks and bypassing authorization completely (Broken Authentication / BAC).
**Learning:** In Node.js JWT implementations, jwt.decode only parses the payload and never verifies the cryptographic signature. This allows malicious actors to forge any user ID or role.
**Prevention:** Never use jwt.decode for authentication or authorization validation. Always use jwt.verify wrapped in a try...catch block to handle exceptions, ensuring the TOKEN_KEY is validated against forged tokens.
