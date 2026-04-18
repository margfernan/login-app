## Context

Greenfield Node.js project with no existing application code. The goal is a minimal but correct REST API for username/password authentication. No database is required — an in-memory array serves as the user store for this training context. Passwords must never be stored in plaintext.

## Goals / Non-Goals

**Goals:**
- Register users with hashed passwords
- Issue JWTs on successful login
- Protect routes via Bearer token middleware
- Keep dependencies minimal and the code easy to follow

**Non-Goals:**
- Password reset or email verification
- Refresh tokens or token revocation
- Persistent storage (database, file system)
- Rate limiting or brute-force protection
- Role-based access control

## Decisions

### Express.js as the HTTP framework
**Decision**: Use Express.js.  
**Rationale**: Standard choice for Node.js APIs; minimal boilerplate; well-understood by learners.  
**Alternative considered**: Fastify — slightly faster but less familiar for training purposes.

### bcrypt for password hashing
**Decision**: Use `bcrypt` with a cost factor of 10.  
**Rationale**: Industry-standard adaptive hashing algorithm; resistant to brute-force attacks.  
**Alternative considered**: `argon2` — more modern but adds complexity for no training benefit here.

### JWT for session tokens
**Decision**: Issue signed JWTs (HS256) on login; no refresh tokens.  
**Rationale**: Stateless, fits REST API style, no server-side session store needed.  
**Alternative considered**: Express sessions with cookies — better for web apps, not pure APIs.

### In-memory user store
**Decision**: Store users in a module-level array.  
**Rationale**: Eliminates DB setup complexity, keeps focus on auth logic.  
**Trade-off**: Data does not persist across server restarts — acceptable for training.

### Ambiguous login error response
**Decision**: Return the same `401` message for "user not found" and "wrong password".  
**Rationale**: Prevents username enumeration attacks (security best practice).

## Risks / Trade-offs

- **In-memory store** → No persistence. Mitigation: documented as a known training constraint; swapping to a DB is a clear next step.
- **No token expiry enforcement on revoke** → Issued tokens are valid until expiry. Mitigation: short expiry (e.g., 1h) reduces the window.
- **No rate limiting** → Login endpoint vulnerable to brute force. Mitigation: out of scope for this change; noted as a future improvement.