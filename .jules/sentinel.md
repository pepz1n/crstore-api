## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Mass Assignment in usersController
**Vulnerability:** The usersController allowed Mass Assignment in the `register` and `update` functions, permitting attackers to escalate privileges by providing arbitrary fields like `role` or modifying sensitive attributes.
**Learning:** Blindly iterating over `Object.keys(req.body)` to assign properties to a model without an allowlist is dangerous.
**Prevention:** Always implement strict `allowedFields` allowlists for updates and hardcode safe default roles (e.g., `role: 'customer'`) for new registrations.
