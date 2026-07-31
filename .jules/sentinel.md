## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Mass Assignment in Controllers
**Vulnerability:** The application was vulnerable to Mass Assignment because user input (`req.body`) was blindly mapped and assigned to database models via `Object.keys()` in controllers (`usersController`, `productController`, `categoryController`). This allows attackers to maliciously modify unauthorized fields (e.g., `role`, `id`, `cart`, `passwordHash`).
**Learning:** Always explicitly allowlist updatable fields when dynamically updating database models to avoid modifying protected attributes.
**Prevention:** Use a specific, hardcoded `allowedFields` array mapped to the expected database schema attributes, filtering user input before assignment to models.
