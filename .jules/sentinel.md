## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - Mass Assignment Vulnerability in User Registration
**Vulnerability:** The `/users` registration endpoint extracted `role` from user input in `usersController.js` and passed it directly to `User.create()`, allowing privilege escalation.
**Learning:** Destructuring `req.body` directly into database creation functions is dangerous and leads to Mass Assignment vulnerabilities. I must explicitly pick allowed fields or enforce secure defaults.
**Prevention:** Always hardcode default privileges for public registration endpoints and never blindly trust user input for critical fields.
