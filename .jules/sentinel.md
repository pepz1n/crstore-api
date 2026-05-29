## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-29 - [Fix Mass Assignment Vulnerabilities in User Updates]
**Vulnerability:** The `register` and `update` functions in `src/controllers/usersController.js` blindly assigned user-provided JSON payloads directly to the Sequelize model (e.g., using destructuring in `register` and `Object.keys(data).forEach` in `update`). This allowed Mass Assignment, specifically Privilege Escalation, where an attacker could provide `{"role": "admin"}` in the request body to become an administrator.
**Learning:** Destructuring raw `req.body` directly into model creation functions or dynamically setting fields using a loop over input keys is dangerous. We must explicitly define which fields are safe to accept from user input.
**Prevention:** Always implement an explicit allowlist (like `const allowedFields = [...]`) when updating models from user input, or explicitly select safe properties. Hardcode default values (e.g., `role = 'customer'`) for sensitive fields during registration instead of reading them from the payload.
