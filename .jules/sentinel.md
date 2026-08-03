## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - Prevent Mass Assignment in UsersController
**Vulnerability:** The usersController accepted arbitrary fields during user creation and update, allowing users to modify their role to become admins or update other restricted fields like token or cart.
**Learning:** Blindly iterating over request body keys or destructuring without hardcoded overrides for sensitive fields leads to privilege escalation.
**Prevention:** Always use explicit allowlists mapped to database schema or hardcode safe defaults for sensitive properties (e.g., role: "customer").
