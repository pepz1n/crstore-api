## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-10-24 - Mass Assignment Fix in User Registration and Updates
**Vulnerability:** The `usersController.js` `update` function dynamically iterated over `Object.keys(data)` and assigned all user-provided properties directly to the database model (`response[datas] = data[datas]`). The `register` function accepted the `role` directly from user input. This allowed a malicious user to overwrite sensitive fields like `role`, `passwordHash`, or `token`, leading to privilege escalation (Mass Assignment).
**Learning:** Dynamically assigning properties from req.body to a Sequelize model without allowlists exposes internal schema attributes to arbitrary modification.
**Prevention:** Always implement an explicit allowlist (e.g., `allowedFields`) for object updates and hardcode safe defaults (e.g., `role: 'customer'`) during registration to prevent unauthorized field modification.
