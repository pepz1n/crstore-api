## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-18 - Mass Assignment & Privilege Escalation in Users Controller
**Vulnerability:** The `register` and `update` functions in `usersController.js` directly accepted fields like `role` from user input without filtering, allowing a malicious user to register as an admin (Privilege Escalation) or modify protected fields like `role` and `passwordHash` (Mass Assignment).
**Learning:** Destructuring user input directly into model creation/updates is dangerous. Always validate and sanitize user inputs.
**Prevention:** Implement strict allowlists (e.g., `allowedFields`) for model updates and hardcode safe defaults (e.g., `role: 'customer'`) for new record creation to avoid unintended data modifications.
