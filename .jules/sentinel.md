## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2026-07-11 - Fix Broken Access Control in Password Reset
**Vulnerability:** The password reset flow in src/utils/email.js had a critical broken access control vulnerability where updatePassword only required an email to change the password, and receiveCode incorrectly cleared the recuperation code prematurely.
**Learning:** Password reset flows require stateless or explicitly tracked tokens across all steps, and verifying an email without code verification in the final update step allows account takeover.
**Prevention:** Always verify a secure token/code in the final state-changing request (like updatePassword) and ensure single-use tokens are only cleared upon successful completion.
