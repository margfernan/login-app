## ADDED Requirements

### Requirement: User can log in and receive a JWT
The system SHALL validate the provided credentials via `POST /login` and return a signed JWT on success.

#### Scenario: Successful login
- **WHEN** a POST request is made to `/login` with a valid username and correct password
- **THEN** the system returns HTTP 200 with `{ "token": "<signed-jwt>" }`

#### Scenario: Invalid credentials — wrong password
- **WHEN** a POST request is made to `/login` with an existing username and an incorrect password
- **THEN** the system returns HTTP 401 with `{ "error": "Invalid credentials" }`

#### Scenario: Invalid credentials — user not found
- **WHEN** a POST request is made to `/login` with a username that does not exist
- **THEN** the system returns HTTP 401 with `{ "error": "Invalid credentials" }` (same message as wrong password to prevent enumeration)

#### Scenario: Missing required fields
- **WHEN** a POST request is made to `/login` with a missing username or password
- **THEN** the system returns HTTP 400 with `{ "error": "Username and password are required" }`
