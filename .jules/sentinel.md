## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2026-05-30 - Prevent Mass Assignment in Controllers
**Vulnerability:** Users could modify protected fields (e.g., `role`, `passwordHash`, `id`) during registration or profile updates by sending these fields in the request body. In `register`, `role` was directly accepted. In `update`, a loop assigned all keys from `req.body` directly to the `User` model.
**Learning:** Destructuring entire payloads or blindly mapping `req.body` to model properties allows malicious users to manipulate critical database fields, especially role elevations (e.g. making themselves an admin).
**Prevention:** Always hardcode default safe values for sensitive fields (like `role: 'customer'`) when creating records, and use strict `allowedFields` allowlists when updating records to selectively process user input.
