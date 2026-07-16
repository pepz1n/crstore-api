## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Broken Access Control in Password Reset
**Vulnerability:** The password reset flow in `src/utils/email.js` allowed any user to change another user's password by only providing their email to the `/update-password` endpoint. The reset code was only verified (and immediately cleared) in the `/try-code` endpoint, completely separating authentication from the actual password update.
**Learning:** Stateless multi-step flows like password resets are prone to Broken Access Control if the final action does not independently verify authorization.
**Prevention:** Always require and verify the reset token or authorization code in the final action endpoint itself, and only clear single-use tokens after the sensitive operation has succeeded.
