## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - Authentication Bypass via jwt.decode
**Vulnerability:** The application used jwt.decode instead of jwt.verify for authentication and authorization checks in multiple utility files, allowing attackers to forge tokens and bypass security.
**Learning:** jwt.decode only decodes the payload without verifying the signature, making it insecure for authentication.
**Prevention:** Always use jwt.verify with the secret key to ensure tokens are authentically signed and haven't been tampered with.
