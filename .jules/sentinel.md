## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2025-02-18 - Mass Assignment and Privilege Escalation in user operations
**Vulnerability:** User controllers mapped user-provided inputs directly into database model updates, permitting an attacker to alter protected attributes. In `register`, a user could pass `role: 'admin'` to escalate privileges. In `update`, any database field could be arbitrarily modified.
**Learning:** Extracting request payloads and feeding them verbatim into ORM create or update procedures without sanitization enables mass assignment vulnerabilities.
**Prevention:** Always implement an explicit allowlist of mutable fields during object creation and modification. Never trust client-provided payloads blindly.
