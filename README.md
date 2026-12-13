# Pamarthi Anil Kumar — Portfolio

A responsive React, Vite, and Material UI portfolio with a separate Express API for contact form email delivery.

## Contact email setup

The browser sends form submissions to `POST /api/contact`. The API validates the request and uses Nodemailer with Gmail SMTP. A success response is returned only after Gmail accepts the configured recipient.

### Create a Gmail App Password

1. Enable 2-Step Verification on the Gmail account used to send portfolio messages.
2. In Google Account security settings, create an App Password for the API.
3. Use the generated App Password, not your regular Gmail password. Remove any spaces when entering it.
4. If App Passwords are not available for the account, use an account or SMTP provider that permits SMTP app credentials.

### Run locally on Windows

Install the frontend dependencies from the project root:

```powershell
npm install
Copy-Item .env.example .env
Copy-Item server\.env.example server\.env
```

Edit both `.env` files:

- Root `.env`: set `VITE_CONTACT_API_URL=http://localhost:3001/api/contact`.
- `server/.env`: set `EMAIL_USER`, `EMAIL_APP_PASSWORD`, `RECEIVER_EMAIL`, and the frontend origin(s) in `FRONTEND_ORIGINS`.
- Keep `.env` values private. `.env` files are ignored by Git; only the placeholder `.env.example` files should be committed.

Start the backend and frontend in separate terminals from the project root:

```powershell
npm --prefix server install
npm --prefix server run dev
```

```powershell
npm run dev
```

The API listens on port `3001` by default. Check `http://localhost:3001/api/health` for its health response. Run backend checks with `npm --prefix server test`.

### Deploy frontend and API

Deploy these as separate services:

1. **API:** deploy the `server` directory to a Node.js host with Node.js 20 or later. Use `npm ci` to install and `npm start` to run. Configure `EMAIL_USER`, `EMAIL_APP_PASSWORD`, `RECEIVER_EMAIL`, `PORT`, and `FRONTEND_ORIGINS` as backend environment variables. `FRONTEND_ORIGINS` must contain the exact deployed frontend origin(s), comma-separated if needed, with no trailing slash. Do not use `*`.
2. **Frontend:** build the project with `npm run build` and publish `dist`. Set the non-secret `VITE_CONTACT_API_URL` at build time to the public API URL, for example `https://api.example.com/api/contact`.
3. Serve both services over HTTPS. If the API host is behind one trusted reverse proxy, set `TRUST_PROXY=1`; leave it unset otherwise.

The rate limiter uses in-memory storage, appropriate for a single API instance. If you deploy multiple API instances, configure a shared rate-limit store so limits apply across instances.

## Validation

Run:

```powershell
npm run lint
npm run build
npm --prefix server test
```

The automated API tests use an injected test transport to verify request handling, email formatting, Reply-To, and delivery-failure behavior without sending real mail. To verify actual Gmail delivery, configure the real backend environment variables and submit the form against the deployed API.
