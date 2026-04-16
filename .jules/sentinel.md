## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Fixed Password Reset Verification Bypass
**Vulnerability:** The `/update-password` endpoint in `src/utils/email.js` allowed updating any user's password solely based on `email` and `newPassword`. The reset `code` (recuperation token) validation was only done in an earlier step (`/try-code`), but it nullified the token before the actual password update, allowing an attacker to bypass the code check entirely during the password update step.
**Learning:** Security checks and state mutations (like nullifying a one-time token) must be tied directly to the sensitive action (password update). Decoupling validation from the action leaves the action endpoint unprotected.
**Prevention:** Ensure that state-changing tokens (like reset codes) are validated in the exact same request that performs the sensitive action, and only invalidated after the action succeeds.
