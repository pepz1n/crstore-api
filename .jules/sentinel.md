## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.

## 2024-06-13 - [Critical: Insecure JWT Validation]
**Vulnerability:** JWT authentication mechanisms across multiple utility files were using `jwt.decode` instead of `jwt.verify`. This allows an attacker to forge a token with any payload (e.g., setting their role to admin) without knowing the secret key, leading to a complete authentication bypass.
**Learning:** Using `jwt.decode` only parses the token payload and does not cryptographically verify the signature. It is completely unsafe for authorization checks. Error handling in validators also leaked sensitive details via `error.message`.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` to ensure tokens were issued by the application and have not been tampered with. Fail securely by catching specific exceptions (like `TokenExpiredError`) and never exposing raw error messages to the client.
