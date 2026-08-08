## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-06-03 - Fixed Password Reset Broken Access Control
**Vulnerability:** The password reset flow suffered from Broken Access Control (BAC). The `receiveCode` function cleared the single-use reset token prematurely, and the `updatePassword` endpoint completely lacked token verification, meaning anyone who knew an email address could arbitrarily update the user’s password.
**Learning:** Clearing single-use verification tokens in intermediate steps breaks the security chain. Authorization checks must be strictly enforced on the final action endpoint (e.g., updating the password).
**Prevention:** Only clear single-use codes *after* the sensitive action is successfully completed, and strictly mandate and verify the token at the final endpoint using strict equality `===`.
