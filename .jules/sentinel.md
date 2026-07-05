## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - [Insecure JWT Decode in Token Verifiers]
**Vulnerability:** Found insecure use of `jwt.decode` in `src/utils/getUserByToken.js` and `src/utils/verifytoken.js` which fails to verify the token signature, allowing forged tokens to bypass authentication.
**Learning:** Incomplete migration to `jwt.verify`. Some middleware were updated while others were missed, leaving critical auth paths vulnerable.
**Prevention:** Always use `jwt.verify` and handle `TokenExpiredError` explicitly to maintain expected API error responses. Ensure all auth middleware use a shared verification utility rather than duplicating logic.
