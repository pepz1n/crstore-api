## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-07-25 - Mass Assignment and Privilege Escalation in Users Controller
**Vulnerability:** The `usersController.js` allowed users to set their own `role` during registration and update any arbitrary field (like `role`, `passwordHash`, or `token`) during profile updates due to a lack of allowlists. This permitted Privilege Escalation to admin.
**Learning:** Blindly iterating over request data and assigning it directly to a database model enables Mass Assignment attacks.
**Prevention:** Always use explicit allowlists (e.g., `allowedFields`) when updating model properties from user input, and securely hardcode defaults (like `role: 'customer'`) for sensitive fields during creation.
