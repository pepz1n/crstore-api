## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Mass Assignment in User Registration and Updates
**Vulnerability:** The `register` and `update` functions in `usersController.js` allowed users to submit arbitrary fields, such as `role`, which could lead to privilege escalation by creating an admin account. The `update` function also used an unsafe `Object.keys(data).forEach` loop.
**Learning:** Destructuring user input without explicit validation or using uncontrolled loops over object keys enables Mass Assignment attacks, especially when model schemas contain sensitive fields like `role` or `passwordHash`.
**Prevention:** Always use strict allowlists (`allowedFields`) for object updates and explicitly exclude sensitive fields from destructuring during creation. Rely on secure database defaults where possible.
