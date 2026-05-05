## 2024-05-18 - Authentication Bypass due to Unverified JWTs

**Vulnerability:** The application was using `jwt.decode` instead of `jwt.verify` for processing authentication tokens across all protected utility routes (`Authenticate.js`, `verifytoken.js`, `adminValidator.js`, `deliverValidator.js`, `getUserByToken.js`). This allowed a malicious actor to forge a JWT with arbitrary payload (e.g., claiming to be `role: "admin"`) and completely bypass authentication without knowing the application secret (`TOKEN_KEY`). Furthermore, manual checks on token expiration (`decodedToken.exp`) were used instead of the cryptographic validation provided by `jwt.verify`.

**Learning:** Incomplete understanding of the difference between decoding a token (which simply reads the base64-encoded payload) and verifying a token (which ensures the cryptographic signature is valid using the secret key). Relying on `jwt.decode` offers zero security guarantees.

**Prevention:** Always use `jwt.verify(token, secret)` for validating JSON Web Tokens on protected endpoints. Ensure that errors thrown by `jwt.verify` (like `TokenExpiredError` or `JsonWebTokenError`) are properly caught in a `try...catch` block. Avoid manually checking standard claims like `exp` when `jwt.verify` handles this inherently.
