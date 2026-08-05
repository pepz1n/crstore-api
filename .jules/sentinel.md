## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2026-08-05 - Secure JWT Validation and Error Handling
**Vulnerability:** JWT authentication was bypassed by using 'jwt.decode' without verifying the cryptographic signature, allowing token forgery. Express middlewares ('adminValidator', 'deliverValidator') also leaked 'error.message' to the client.
**Learning:** Relying on 'jwt.decode' allows complete authentication bypass because it only base64 decodes the payload without validating the secret key. Exposing raw exception details aids attackers in recon.
**Prevention:** Always use 'jwt.verify(token, process.env.TOKEN_KEY)' wrapped in a try...catch block to validate signatures and handle 'TokenExpiredError' explicitly. Catch unhandled errors securely without passing 'error.message' to the client.
