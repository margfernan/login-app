## ADDED Requirements

### Requirement: Protected routes require a valid Bearer token
The system SHALL reject requests to protected endpoints that do not include a valid JWT in the `Authorization: Bearer <token>` header.

#### Scenario: Accessing a protected route with a valid token
- **WHEN** a GET request is made to `/me` with a valid `Authorization: Bearer <token>` header
- **THEN** the system returns HTTP 200 with the authenticated user's information (e.g., `{ "username": "<username>" }`)

#### Scenario: Accessing a protected route without a token
- **WHEN** a GET request is made to `/me` with no `Authorization` header
- **THEN** the system returns HTTP 401 with `{ "error": "No token provided" }`

#### Scenario: Accessing a protected route with an invalid or expired token
- **WHEN** a GET request is made to `/me` with a malformed, tampered, or expired JWT
- **THEN** the system returns HTTP 401 with `{ "error": "Invalid or expired token" }`
