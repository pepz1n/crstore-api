## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - Fix Mass Assignment in category and product controllers
**Vulnerability:** The `update` methods in `categoryController.js` and `productController.js` iterate blindly over `Object.keys(datas)` and assign them directly to the Sequelize models, which allows Mass Assignment attacks.
**Learning:** Always explicitly map allowed inputs when updating database objects using Sequelize or similar ORMs to prevent attackers from modifying fields they shouldn't have access to.
**Prevention:** Use an explicit allowlist (e.g., `allowedFields = ['name']`) derived from the model schemas, and verify each before assignment.
