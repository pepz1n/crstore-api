## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-24 - Fix Mass Assignment in User Controller
**Vulnerability:** The register and update functions allowed users to supply arbitrary fields like 'role', leading to privilege escalation.
**Learning:** Destructuring user input or iterating over object keys to directly update a database model without an allowlist enables Mass Assignment attacks.
**Prevention:** Always use strict allowlists (e.g., allowedFields) and hardcode secure defaults (e.g., role: 'customer') to prevent unauthorized property assignment.
