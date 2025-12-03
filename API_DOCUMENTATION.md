# FinTrack API Reference

Complete API documentation for the FinTrack backend service.

## Base URL

```
http://localhost:8080
```

## Authentication

Most endpoints require authentication via JWT tokens. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## Response Codes

| Code | Description |
|------|-------------|
| 200 | Success |
| 201 | Created |
| 400 | Bad Request - Invalid input |
| 401 | Unauthorized - Missing or invalid token |
| 404 | Not Found |
| 500 | Internal Server Error |

---

## Authentication Endpoints

### Register New User

Create a new user account.

**Endpoint:** `POST /register`

**Authentication:** Not required

**Request Body:**
```json
{
  "username": "string (required, unique)",
  "email": "string (required, unique, valid email)",
  "password": "string (required, min 6 characters)"
}
```

**Success Response (201):**
```json
{
  "id": 1,
  "username": "johndoe",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input data
- `500 Internal Server Error` - User creation failed (e.g., duplicate email/username)

**Example:**
```bash
curl -X POST http://localhost:8080/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "johndoe",
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

---

### Login

Authenticate an existing user.

**Endpoint:** `POST /login`

**Authentication:** Not required

**Request Body:**
```json
{
  "email": "string (required)",
  "password": "string (required)"
}
```

**Success Response (200):**
```json
{
  "id": 1,
  "username": "johndoe",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Invalid credentials

**Example:**
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "securepass123"
  }'
```

---

## User Endpoints

### Get User Profile

Retrieve the authenticated user's profile information.

**Endpoint:** `GET /user`

**Authentication:** Required

**Success Response (200):**
```json
{
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com"
}
```

**Error Responses:**
- `401 Unauthorized` - Missing or invalid token
- `404 Not Found` - User not found

**Example:**
```bash
curl -X GET http://localhost:8080/user \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### Get Portfolio

Retrieve portfolio summary (placeholder endpoint).

**Endpoint:** `GET /portfolio`

**Authentication:** Required

**Success Response (200):**
```json
{
  "message": "Portfolio data"
}
```

**Error Responses:**
- `401 Unauthorized` - Missing or invalid token

**Example:**
```bash
curl -X GET http://localhost:8080/portfolio \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Asset Endpoints

### Get All Assets

Retrieve all assets for the authenticated user.

**Endpoint:** `GET /assets`

**Authentication:** Required

**Success Response (200):**
```json
[
  {
    "id": 1,
    "user_id": 1,
    "name": "Apple Inc.",
    "type": "stock",
    "quantity": 10.5,
    "buy_price": 150.00,
    "current_price": 175.50
  },
  {
    "id": 2,
    "user_id": 1,
    "name": "Bitcoin",
    "type": "crypto",
    "quantity": 0.5,
    "buy_price": 45000.00,
    "current_price": 50000.00
  }
]
```

**Error Responses:**
- `401 Unauthorized` - Missing or invalid token
- `500 Internal Server Error` - Database error

**Example:**
```bash
curl -X GET http://localhost:8080/assets \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

### Create Asset

Add a new asset to the user's portfolio.

**Endpoint:** `POST /assets`

**Authentication:** Required

**Request Body:**
```json
{
  "name": "string (required)",
  "type": "string (required, e.g., 'stock', 'crypto', 'mutual fund')",
  "quantity": "number (required, decimal)",
  "buy_price": "number (required, decimal)",
  "current_price": "number (required, decimal)"
}
```

**Success Response (201):**
```json
{
  "id": 3,
  "user_id": 1,
  "name": "Tesla Inc.",
  "type": "stock",
  "quantity": 5.0,
  "buy_price": 200.00,
  "current_price": 250.00
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Missing or invalid token
- `500 Internal Server Error` - Asset creation failed

**Example:**
```bash
curl -X POST http://localhost:8080/assets \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Tesla Inc.",
    "type": "stock",
    "quantity": 5.0,
    "buy_price": 200.00,
    "current_price": 250.00
  }'
```

---

### Update Asset

Update an existing asset's information.

**Endpoint:** `PUT /assets/:id`

**Authentication:** Required

**URL Parameters:**
- `id` - Asset ID (integer)

**Request Body:**
```json
{
  "name": "string (required)",
  "type": "string (required)",
  "quantity": "number (required, decimal)",
  "buy_price": "number (required, decimal)",
  "current_price": "number (required, decimal)"
}
```

**Success Response (200):**
```json
{
  "message": "Asset updated"
}
```

**Error Responses:**
- `400 Bad Request` - Invalid input data
- `401 Unauthorized` - Missing or invalid token
- `500 Internal Server Error` - Update failed

**Example:**
```bash
curl -X PUT http://localhost:8080/assets/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Apple Inc.",
    "type": "stock",
    "quantity": 15.0,
    "buy_price": 150.00,
    "current_price": 180.00
  }'
```

---

### Delete Asset

Remove an asset from the portfolio.

**Endpoint:** `DELETE /assets/:id`

**Authentication:** Required

**URL Parameters:**
- `id` - Asset ID (integer)

**Success Response (200):**
```json
{
  "message": "Asset deleted"
}
```

**Error Responses:**
- `401 Unauthorized` - Missing or invalid token
- `500 Internal Server Error` - Deletion failed

**Example:**
```bash
curl -X DELETE http://localhost:8080/assets/1 \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

---

## Asset Types

The following asset types are supported:

| Type | Description |
|------|-------------|
| `stock` | Stock market investments |
| `crypto` | Cryptocurrency holdings |
| `mutual fund` | Mutual fund investments |

---

## Error Response Format

All error responses follow this format:

```json
{
  "error": "Error message description"
}
```

---

## JWT Token Details

### Token Structure

Tokens contain the following claims:
```json
{
  "user_id": 1,
  "exp": 1234567890
}
```

### Token Expiration

- Tokens expire after **72 hours** from issuance
- After expiration, users must log in again to obtain a new token

### Token Usage

Include the token in the Authorization header for all protected endpoints:
```
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

---

## Rate Limiting

Currently, there is no rate limiting implemented. This should be added for production use.

---

## CORS Policy

The API accepts requests from:
- `http://localhost:5173` (development frontend)

To add additional origins, modify the CORS configuration in `routes/routes.go`.

---

## Data Validation

### Username
- Required
- Must be unique
- Maximum 50 characters

### Email
- Required
- Must be a valid email format
- Must be unique
- Maximum 100 characters

### Password
- Required
- Minimum 6 characters recommended
- Stored as bcrypt hash

### Asset Quantity
- Decimal number with up to 6 decimal places
- Must be greater than 0

### Prices
- Decimal number with up to 2 decimal places
- Must be greater than 0

---

## Testing the API

### Using cURL

All examples in this documentation use cURL. Replace `YOUR_TOKEN_HERE` with your actual JWT token.

### Using Postman

1. Import the API endpoints into Postman
2. Set the base URL to `http://localhost:8080`
3. For protected endpoints, add Authorization header:
   - Type: Bearer Token
   - Token: `<your-jwt-token>`

### Using the Frontend

The React frontend provides a user-friendly interface to interact with all API endpoints.

---

## Changelog

### Version 1.0.0
- Initial API release
- User registration and authentication
- Asset CRUD operations
- JWT-based authentication
- CORS support

---

## Support

For API issues or questions, please open an issue in the repository.
