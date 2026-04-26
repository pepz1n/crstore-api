## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Unverified JWT Decodes Let Attackers Forge Authentication
**Vulnerability:** The application was using `jwt.decode` instead of `jwt.verify` to read token contents in validation middleware. This allowed an attacker to trivially forge a token to impersonate any user, bypass admin checks, and authenticate without needing the secret key. In addition, error blocks were leaking the full inner `error.message` on validation failures.
**Learning:** `jwt.decode` simply parses the base64-encoded payload without checking the signature. It should never be used for authenticating or trusting the token payload.
**Prevention:** Always use `jwt.verify(token, secret)` on incoming requests. Always implement error blocks to not reveal sensitive internal error states, particularly returning generic unauthorized messages, unless explicitly checking for properties like `error.name === 'TokenExpiredError'` to preserve API response logic.
