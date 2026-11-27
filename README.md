# Survey King — starter build

This is a starter project, not a deployed public service and not a real-money survey platform.

## Included
- User registration and login
- Password hashing using Node.js scrypt
- Admin account bootstrap through environment variables
- Admin panel to create and pause surveys
- User survey submissions (one response per user per survey)
- Demo points only; admin can add demo points
- Basic security headers, session cookies, and API rate limiting

## Requirements
- Node.js 20 or newer
- A computer or hosting service that can run Node.js
- Persistent disk storage for the SQLite database

## Run locally
1. Extract the ZIP.
2. Open a terminal in the extracted folder.
3. Run `npm install`.
4. Copy `.env.example` to `.env` and set the values. Do not publish `.env`.
5. Run `npm start`.
6. Open `http://localhost:3000`.

The app reads environment variables directly. If your terminal does not load `.env` automatically, set them in your hosting dashboard or use a dotenv package in a local-only setup.

## First admin account
Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` before the first start. The password must be at least 12 characters and no more than 72 UTF-8 bytes. The admin is created only if that email does not already exist.

## Important before public launch
- This starter does not include a real survey-provider integration, verified survey inventory, real wallet, or real payouts.
- Demo points are not money and cannot be withdrawn.
- Do not collect real identity, banking, or payment information in this starter.
- The default express-session MemoryStore is for development only. Use a persistent production session store before launch.
- Use HTTPS, persistent database backups, email verification, password reset, CSRF protection, monitoring, privacy/terms pages, and a security review.
- A qualified adult/developer should review hosting, legal, privacy, and payment-provider requirements before any public launch.
- Never put real user data into a test deployment.

## Password note
Passwords must be at least 12 characters and no more than 72 UTF-8 bytes. This starter hashes passwords with Node.js scrypt.
