## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-05-15 - Mass Assignment in User Controller
**Vulnerability:** The usersController register and update functions accepted unsanitized objects, allowing privilege escalation (setting role: admin).
**Learning:** Object iteration or destructuring without strict allowlists permits critical Mass Assignment vulnerabilities in Node/Sequelize applications.
**Prevention:** Always implement strict allowlists matching schema definitions before assigning request payload properties to models.
