## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-05-24 - JWT Signature Bypass via jwt.decode
**Vulnerability:** The application used `jwt.decode` in authorization middlewares (`Authenticate.js`, `adminValidator.js`, `deliverValidator.js`, etc.) instead of `jwt.verify`. This allowed an attacker to craft a forged token with any payload (e.g., role="admin") since `jwt.decode` does not check the cryptographic signature, leading to a critical authorization bypass.
**Learning:** Developers sometimes confuse `jwt.decode` with `jwt.verify` or assume the signature is verified simply because the token is parsed.
**Prevention:** Always use `jwt.verify` with a secure secret (`process.env.TOKEN_KEY`) to ensure the token's integrity and authenticity before trusting its claims.
