## 1. Project Setup

- [x] 1.1 Install dependencies: `express`, `bcrypt`, `jsonwebtoken`
- [x] 1.2 Create project structure: `src/index.js`, `src/routes/auth.js`, `src/middleware/authenticate.js`

## 2. In-Memory User Store

- [x] 2.1 Create in-memory users array in `src/store/users.js` with helper functions (`findByUsername`, `addUser`)

## 3. Auth Routes

- [x] 3.1 Implement `POST /register` — validate input, check for duplicate username, hash password with bcrypt, store user, return 201
- [x] 3.2 Implement `POST /login` — validate input, find user, compare password with bcrypt, sign and return JWT on success, return 401 on failure

## 4. Auth Middleware

- [x] 4.1 Implement `authenticateToken` middleware — extract Bearer token from `Authorization` header, verify JWT, attach user to `req.user`, return 401 on missing or invalid token

## 5. Protected Routes

- [x] 5.1 Implement `GET /me` — apply `authenticateToken` middleware, return `{ username }` from `req.user`

## 6. Wire Up

- [x] 6.1 Create Express app in `src/index.js`, mount auth routes, start server on configurable port
