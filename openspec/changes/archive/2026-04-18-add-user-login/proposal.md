## Why

The login-app has no authentication mechanism. Users need a way to register and securely log in via a REST API so that protected resources can be accessed with verifiable identity.

## What Changes

- New `POST /register` endpoint — accepts username and password, stores hashed credentials
- New `POST /login` endpoint — validates credentials, returns a signed JWT
- New `GET /me` endpoint — protected route returning the authenticated user's info
- JWT authentication middleware for protecting routes

## Capabilities

### New Capabilities

- `user-registration`: Register a new user with username and password
- `user-authentication`: Authenticate an existing user and receive a JWT token
- `protected-routes`: Access protected API endpoints using a Bearer token

### Modified Capabilities

## Impact

- New dependencies: `express`, `bcrypt`, `jsonwebtoken`
- New files: `src/index.js`, `src/routes/auth.js`, `src/middleware/authenticate.js`
- In-memory user store (array) — no database required
- No breaking changes — greenfield project