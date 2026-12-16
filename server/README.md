# Thinqscribe Backend API

Complete Node.js/Express backend for the Thinqscribe academic writing platform.

## Setup

1. Install dependencies:
```bash
cd server
npm install
```

2. Configure environment variables in `.env`:
```
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
PORT=5000
```

3. Start the server:
```bash
# Development mode with auto-reload
npm run dev

# Production mode
npm start
```

## Account email

Set the following variables in the backend environment. The sender address must use a domain verified in Resend.

```dotenv
RESEND_API_KEY=
RESEND_FROM_EMAIL=The Scribe Research <accounts@thescriberesearch.com>
APP_URL=https://www.thescriberesearch.com
```

Set `APP_URL` to the public frontend origin that serves `/reset-password` and `/verify-email`. For local testing, use `http://localhost:3000` or the port your frontend is running on. The API also accepts the existing `RESEND_APIKEY` spelling.

The backend loads `server/.env` regardless of the startup directory. Hosted deployments use the environment of the backend service. Startup logs identify missing email configuration without showing secrets. Resend rejections are logged by HTTP status. A successful reset request confirms receipt of the request. Check the corresponding Resend email event to confirm delivery.

Signup sends a welcome and confirmation email. Password recovery issues a single-use link valid for 30 minutes. Resetting or changing a password revokes older sessions and sends a notification. Existing users will need to sign in once after upgrading from the previous session token format.

## API Endpoints

### Authentication Routes

#### POST /api/auth/signup
Register a new user.
```bash
curl -X POST http://localhost:5000/api/auth/signup \
-H "Content-Type: application/json" \
-d '{"name":"John Doe","email":"john@example.com","password":"Example passphrase 42"}'
```

#### POST /api/auth/login
Login existing user.
```bash
curl -X POST http://localhost:5000/api/auth/login \
-H "Content-Type: application/json" \
-d '{"email":"john@example.com","password":"Example passphrase 42"}'
```

#### GET /api/auth/me
Get current user (protected route).
```bash
curl http://localhost:5000/api/auth/me \
-H "Authorization: Bearer YOUR_JWT_TOKEN"
```

#### POST /api/auth/forgot-password
Request password reset.
```bash
curl -X POST http://localhost:5000/api/auth/forgot-password \
-H "Content-Type: application/json" \
-d '{"email":"john@example.com"}'
```

| Endpoint | Input | Purpose |
| --- | --- | --- |
| `POST /api/auth/reset-password` | `token`, `password` | Set a new password using the emailed link |
| `POST /api/auth/change-password` | Session token, `currentPassword`, `password` | Change the password and rotate the current session |
| `POST /api/auth/verify-email` | `token` | Confirm an email address using the emailed link |
| `POST /api/auth/resend-verification` | Session token | Request a new confirmation link |

## Tech Stack

- Node.js with ES Modules
- Express.js 4.18.2
- MongoDB with Mongoose 8.0.3
- JWT authentication
- bcryptjs for password hashing
- express-validator for input validation
