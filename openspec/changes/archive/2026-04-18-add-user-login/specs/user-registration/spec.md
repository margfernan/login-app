## ADDED Requirements

### Requirement: User can register with username and password
The system SHALL accept a username and password via `POST /register`, hash the password, and store the user in memory.

#### Scenario: Successful registration
- **WHEN** a POST request is made to `/register` with a unique username and a non-empty password
- **THEN** the system stores the user with a bcrypt-hashed password and returns HTTP 201 with `{ "message": "User registered successfully" }`

#### Scenario: Username already taken
- **WHEN** a POST request is made to `/register` with a username that already exists
- **THEN** the system returns HTTP 409 with `{ "error": "Username already taken" }`

#### Scenario: Missing required fields
- **WHEN** a POST request is made to `/register` with a missing username or password
- **THEN** the system returns HTTP 400 with `{ "error": "Username and password are required" }`
