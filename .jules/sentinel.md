## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2025-03-05 - Fix Mass Assignment in Controllers
**Vulnerability:** The `update` functions in `categoryController.js` and `productController.js` were using `Object.keys(datas).forEach(data => model[data] = datas[data])`, allowing attackers to modify any database column by passing unexpected keys in the payload.
**Learning:** Naively copying all properties from the request body directly onto Sequelize model instances exposes the application to Mass Assignment / Overposting vulnerabilities.
**Prevention:** Always use strict allowlists (`allowedFields.includes(key)`) or explicit assignment (e.g., `model.name = datas.name`) when updating records from user input.
