## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## $(date +%Y-%m-%d) - Critical JWT Signature Bypass
**Vulnerability:** The application was using `jwt.decode` instead of `jwt.verify` to read tokens across multiple authentication middlewares (`src/utils/verifytoken.js`, `Authenticate.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`). This completely bypassed cryptographic signature validation, allowing attackers to forge arbitrary tokens.
**Learning:** Developers sometimes confuse `jwt.decode` (which only base64 decodes the payload) with `jwt.verify` (which cryptographically validates the token). When dealing with generic auth middleware, it is essential to trace exactly how the token is validated. Also, throwing generic HTTP errors can leak stack traces when the generic try-catch blocks simply output `data: error.message`, which occurred here.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)`. In cases where token validation can intentionally fail (e.g., token expired), use proper try-catch handling. Prevent leaking stack traces to the client by logging errors server-side instead of returning `error.message`.
