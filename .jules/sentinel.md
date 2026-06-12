## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-06-12 - Critical Vulnerability: Forged JWTs via jwt.decode
**Vulnerability:** Multiple authentication/authorization middlewares were using jwt.decode which only parses the payload but does not verify the cryptographic signature. This allows attackers to forge tokens.
**Learning:** jwt.decode should never be used for authentication. Always verify the signature.
**Prevention:** Use jwt.verify(token, process.env.TOKEN_KEY) instead, wrapped in a try...catch block to handle invalid or expired tokens.
