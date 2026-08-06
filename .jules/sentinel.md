## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2026-08-06 - Insecure JWT Authentication and Information Leakage
**Vulnerability:** Several middleware files used `jwt.decode` instead of `jwt.verify` to validate tokens, leading to potential authentication bypass since the token signature was never checked. Additionally, validation middlewares leaked error details directly to the client response.
**Learning:** Using `jwt.decode` is solely for reading token contents and inherently unsafe for authorization, as it doesn't verify the cryptographic signature. Leaking unhandled error exceptions in the response provides attackers with potentially sensitive system context.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` wrapped in a `try...catch` block to ensure token validity. Fail securely by ensuring error messages returned to the client are generic and do not expose stack traces or detailed error messages.
