## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Overly Permissive CORS and Large Payload Limit
**Vulnerability:** The application used an overly permissive CORS configuration (`callback(null, true)`) and allowed excessively large request payloads (`50mb`).
**Learning:** Developers often set overly permissive defaults during early development for convenience, which can later be exploited for unauthorized cross-origin requests or Denial of Service (DoS) attacks.
**Prevention:** Always restrict CORS origins using environment variables and enforce strict, reasonable payload size limits.
