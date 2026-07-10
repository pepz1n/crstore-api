## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2025-01-20 - Broken Access Control in Password Reset
**Vulnerability:** The `updatePassword` endpoint in `src/utils/email.js` allowed password resets based solely on the user's email, without validating the reset code, allowing an attacker to reset any user's password. Additionally, `receiveCode` was vulnerable to timing/state manipulation since it cleared the code before the password was actually changed.
**Learning:** Security controls must be enforced at the action's endpoint (the actual update), not just in intermediate verification steps.
**Prevention:** Always validate authorization tokens/codes directly in the state-mutating function, and only consume single-use tokens after the corresponding action successfully completes.
