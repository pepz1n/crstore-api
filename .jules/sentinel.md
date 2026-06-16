## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Fixed Mass Assignment and Privilege Escalation in Users Controller
**Vulnerability:** The `register` and `update` functions blindly accepted properties from user input, allowing attackers to override sensitive fields such as `role`.
**Learning:** Blindly assigning `Object.keys(data)` or passing full destructured payloads to model create/update methods allows attackers to elevate privileges.
**Prevention:** Always implement a strict allowlist of editable fields for updates and hardcode safe defaults (e.g., `role: 'customer'`) for new registrations.
