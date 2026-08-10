## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2026-08-10 - Fix JWT Signature Validation Bypass
**Vulnerability:** JWT authentication was completely bypassed because `jwt.decode` was used instead of `jwt.verify`. `jwt.decode` extracts token payloads without validating the cryptographic signature, allowing an attacker to impersonate any user by forging tokens.
**Learning:** Using `jwt.decode` on untrusted client tokens is extremely dangerous as it trusts the unverified payload.
**Prevention:** Always use `jwt.verify` with the secret key to ensure tokens were issued by the application and have not been tampered with. Handle exceptions such as `TokenExpiredError` explicitly.
