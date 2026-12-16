# The Scribe Research

The Scribe Research helps students, researchers, and teams find support with research design, academic writing, data analysis, and editing. The writer directory is searchable by discipline and specialty. Each profile links directly to WhatsApp with a message tailored to the discipline.

[Website](https://www.thescriberesearch.com) · [Writer directory](https://www.thescriberesearch.com/writers)

## What’s in the repository

- `client/` contains the React and Vite frontend, including the homepage, writer directory, inquiry form, and account screens.
- `server/` contains the Express API, MongoDB user models, and Resend integration for account confirmation, password resets, and password-change notifications.
- `vercel.json` and `render.yaml` configure the frontend and backend deployments.

## Run locally

Use Node.js 22 or later, npm, and a local MongoDB instance or MongoDB Atlas. Install the frontend and backend dependencies from the repository root.

```sh
npm --prefix server ci
npm --prefix client ci
```

Create `server/.env` with the settings below. Replace the JWT placeholder with your own random value and use your MongoDB connection string when running against Atlas.

```dotenv
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://127.0.0.1:27017/thinqscribe
JWT_SECRET=replace-with-a-random-secret
APP_URL=http://localhost:3000
ALLOWED_ORIGINS=http://localhost:3000
```

For account email, add `RESEND_API_KEY` to `server/.env`. The backend also accepts `RESEND_APIKEY`. The default sender is `accounts@thescriberesearch.com`. Set `RESEND_FROM_EMAIL` to override it with an address on a verified sending domain. Keep backend credentials in the backend environment.

The frontend defaults to `http://localhost:5000` for the API. Set `VITE_API_URL` in `client/.env` when using a different API origin. If Vite uses a different port, update the backend’s `APP_URL` and `ALLOWED_ORIGINS` to match.

Run these commands in separate terminals from the repository root.

```sh
npm --prefix server run dev
npm --prefix client run dev
```

Open the [local website](http://localhost:3000) or check the [API and database health](http://localhost:5000/api/health).

## Account API

Endpoints marked **Bearer token** require an `Authorization: Bearer <token>` header.

| Method | Endpoint | Purpose | Access |
| --- | --- | --- | --- |
| GET | `/api/health` | Check API and database status | Public |
| POST | `/api/auth/signup` | Create an account | Public |
| POST | `/api/auth/login` | Sign in | Public |
| GET | `/api/auth/me` | Read the current account | Bearer token |
| POST | `/api/auth/resend-verification` | Request a new confirmation email | Bearer token |
| POST | `/api/auth/verify-email` | Confirm an email address with its token | Confirmation token |
| POST | `/api/auth/forgot-password` | Request a password reset email | Public |
| POST | `/api/auth/reset-password` | Set a new password with the emailed token | Reset token |
| POST | `/api/auth/change-password` | Change the password from the account page | Bearer token |

New passwords require at least eight characters. A password reset link expires after 30 minutes and can be used once. Changing or resetting a password invalidates older sessions.

## Deploy

Build the frontend with `npm --prefix client run build`. The output goes to `client/dist`.

The frontend deploys to Vercel and defaults to the [hosted Render API](https://thinqscribe-1.onrender.com/api/health). From the repository root, link the existing Vercel project with `vercel link`. Use `vercel deploy` for a preview or `vercel deploy --prod` to publish to production. [Vercel setup](client/VERCEL_DEPLOYMENT.md)

The backend deploys separately to Render using `server/` as its root directory. Set `MONGODB_URI`, `JWT_SECRET`, and `RESEND_API_KEY` in Render. Use `https://www.thescriberesearch.com` for `APP_URL` and include the frontend origin in `ALLOWED_ORIGINS`. Deploy backend changes first when an update affects both the account screens and the API. [Backend setup](server/README.md)
