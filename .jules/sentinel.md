## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-07-19 - Broken Access Control in Password Reset
**Vulnerability:** The `/update-password` endpoint allowed password changes based solely on the `email` field without validating the password reset token (`code`), and errors exposed internal stack details.
**Learning:** Security tokens must be strictly validated at the exact moment of the sensitive action (password update), rather than just during an intermediate verification step (`/try-code`). Clearing the token too early leaves the final endpoint unprotected if it doesn't also require and verify the token.
**Prevention:** Always require and strictly verify security tokens on the final action endpoint, delay clearing the single-use token until the action is fully completed, and ensure `catch` blocks fail securely without leaking internal error details.
