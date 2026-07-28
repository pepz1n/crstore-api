## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2026-07-28 - Missing JWT Signature Verification
**Vulnerability:** The application used jwt.decode instead of jwt.verify to parse JWT tokens for authentication and authorization. This allowed attackers to forge tokens and bypass access controls.
**Learning:** Using jwt.decode only decodes the payload without verifying the cryptographic signature, leading to Critical Broken Access Control vulnerabilities.
**Prevention:** Always use jwt.verify with a strong secret key (e.g., process.env.TOKEN_KEY) to validate tokens before trusting their payload.
