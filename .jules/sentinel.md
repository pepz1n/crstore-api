## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - Unverified JWT Signatures
**Vulnerability:** Use of `jwt.decode` instead of `jwt.verify` across authentication and authorization middleware allows attackers to forge tokens with arbitrary content and bypass all access controls.
**Learning:** Developers sometimes confuse `jwt.decode`, which only parses the payload, with `jwt.verify`, which actually checks the cryptographic signature.
**Prevention:** Always enforce the use of `jwt.verify` with the correct secret key when authenticating or authorizing users based on tokens.
