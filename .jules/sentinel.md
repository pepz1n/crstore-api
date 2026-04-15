## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-28 - Weak Password Reset Token Generation
**Vulnerability:** The application was generating highly predictable and weak 2-byte (4 hex characters) password reset tokens using `crypto.randomBytes(2).toString('hex')`. This would allow an attacker to easily brute-force the reset token for any user account.
**Learning:** Security-sensitive random values, especially those used for authentication or authorization (like password reset codes), require sufficient entropy to prevent guessing attacks. A 4-character hex code only has 65,536 possible combinations, which can be quickly enumerated.
**Prevention:** Always use cryptographically secure random number generators with sufficient entropy (e.g., at least 32 bytes for a 256-bit token length) for sensitive tokens like password reset codes, API keys, or session identifiers. Use `crypto.randomBytes(32).toString('hex')` or similar robust mechanisms.
