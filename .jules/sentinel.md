## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-07-15 - Mass Assignment Vulnerability in Category and Product Controllers
**Vulnerability:** The `update` functions in `categoryController.js` and `productController.js` iterated over all keys in the `datas` object and directly assigned them to the model instances without any validation or allowlist, leading to Mass Assignment vulnerabilities.
**Learning:** Iterating blindly over user input to update model attributes allows attackers to modify arbitrary fields, potentially bypassing business logic or access controls.
**Prevention:** Always use strict allowlists (`allowedFields`) when updating objects with user input, verifying the exact attribute names from the model schema before assignment.
