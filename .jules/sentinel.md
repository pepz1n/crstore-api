## 2024-05-24 - Removed Hardcoded Secrets
**Vulnerability:** Hardcoded API key in `forget.js` and `src/utils/email.js`, database passwords leaked in checked-in `.env`, and user activity logged into checked-in `access.log`.
**Learning:** It is extremely common for developers to forget removing sensitive constants or to neglect the `.gitignore` file when committing initial logic for external services or logging.
**Prevention:** Always use environment variables for sensitive API keys, add `.env` and log files to `.gitignore` prior to commit, and distribute a `.env.example` instead.
## 2024-06-06 - Unverified JWT Signature Bypass
**Vulnerability:** The application was using `jwt.decode` to extract the user payload from the authentication token. This merely decodes the base64 payload without verifying the cryptographic signature, allowing an attacker to forge tokens by changing the payload and signing it with an arbitrary key (or no key).
**Learning:** The application used `jwt.decode` presumably because it handles token parsing easily, but failed to realize it doesn't offer any authenticity checks.
**Prevention:** Always use `jwt.verify(token, process.env.TOKEN_KEY)` to ensure the token hasn't been tampered with and was signed by the server's private key.
