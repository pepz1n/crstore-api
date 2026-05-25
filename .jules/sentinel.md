## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Mass Assignment in User Update
**Vulnerability:** The `update` function in `src/controllers/usersController.js` iterated over all properties provided in the user request and applied them directly to the User object using `response[datas] = data[datas]`. This allowed arbitrary updates, including escalation of privileges by modifying the `role` field.
**Learning:** Even if functions like `register` are patched against Mass Assignment, dynamically constructing updates by iterating over all user-provided keys is inherently risky and often leads to Mass Assignment vulnerabilities if it is done without a strict whitelist of fields.
**Prevention:** Always use an explicit allowlist (like `allowedFields = ['name', 'email', ...]`) before assigning properties, or explicitly destructure and handle only the known safe fields from the request payload.
