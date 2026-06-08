## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-28 - Mass Assignment and Privilege Escalation in User Controller
**Vulnerability:** User registration (`register`) and updates (`update`) in `usersController.js` accepted arbitrary fields from the request body, allowing privilege escalation (e.g., setting `role: 'admin'`) and unauthorized modification of sensitive data.
**Learning:** Iterating over `req.body` and directly assigning its properties to a model, or passing unfiltered data to `User.create`, exposes the application to Critical Mass Assignment vulnerabilities.
**Prevention:** Always enforce a strict allowlist (e.g., `allowedFields`) for update operations and hardcode safe defaults (like `role: 'customer'`) during user creation to ensure sensitive fields cannot be tampered with.
