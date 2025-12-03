# FinTrack System Architecture

## Overview

FinTrack is a full-stack web application built with a clean separation between frontend and backend. The architecture follows RESTful API design principles with JWT-based authentication.

## Architecture Diagram

```mermaid
graph TB
    subgraph "Frontend Layer"
        UI[React UI]
        Router[React Router]
        API_Client[Axios API Client]
    end
    
    subgraph "Backend Layer"
        Server[Gin Web Server]
        Routes[Route Handlers]
        Middleware[Auth Middleware]
        Controllers[Controllers]
        Models[Data Models]
    end
    
    subgraph "Data Layer"
        DB[(PostgreSQL Database)]
    end
    
    UI --> Router
    Router --> API_Client
    API_Client -->|HTTP/JSON| Server
    Server --> Routes
    Routes --> Middleware
    Middleware --> Controllers
    Controllers --> Models
    Models --> DB
    
    style UI fill:#61DAFB
    style Server fill:#00ADD8
    style DB fill:#336791
```

## Technology Stack

### Frontend
- **React 19.2.0**: UI framework
- **Vite 7.2.4**: Build tool and dev server
- **React Router DOM 7.9.6**: Client-side routing
- **Axios 1.13.2**: HTTP client for API calls
- **CSS**: Styling

### Backend
- **Go 1.25.3**: Programming language
- **Gin**: Web framework
- **sqlx**: SQL toolkit
- **JWT**: Authentication tokens
- **bcrypt**: Password hashing

### Database
- **PostgreSQL**: Relational database

## Component Architecture

### Frontend Components

```
frontend/
├── src/
│   ├── pages/
│   │   ├── Login.jsx          # User login page
│   │   ├── Register.jsx       # User registration page
│   │   ├── Dashboard.jsx      # Main dashboard
│   │   └── AssetForm.jsx      # Asset creation/editing form
│   ├── components/            # Reusable UI components
│   ├── api.js                 # Axios configuration & API calls
│   ├── App.jsx                # Main application component
│   └── main.jsx               # Application entry point
```

### Backend Components

```
backend/
├── config/
│   └── db.go                  # Database connection & schema
├── controllers/
│   ├── auth_controller.go     # Authentication logic
│   └── asset_controller.go    # Asset management logic
├── middleware/
│   └── auth.go                # JWT authentication middleware
├── models/
│   ├── user.go                # User data model
│   └── asset.go               # Asset data model
├── routes/
│   └── routes.go              # API route definitions
├── services/
│   └── marketdata.go          # External market data (future)
└── utils/
    ├── auth.go                # Authentication utilities
    └── hash.go                # Password hashing utilities
```

## Data Flow

### Authentication Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Database
    
    User->>Frontend: Enter credentials
    Frontend->>Backend: POST /login
    Backend->>Database: Query user
    Database-->>Backend: User data
    Backend->>Backend: Verify password (bcrypt)
    Backend->>Backend: Generate JWT token
    Backend-->>Frontend: Return token + user info
    Frontend->>Frontend: Store token in localStorage
    Frontend-->>User: Redirect to dashboard
```

### Asset Management Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Middleware
    participant Controller
    participant Database
    
    User->>Frontend: Request assets
    Frontend->>Middleware: GET /assets + Bearer token
    Middleware->>Middleware: Validate JWT
    Middleware->>Controller: Forward request with userID
    Controller->>Database: SELECT assets WHERE user_id=?
    Database-->>Controller: Asset records
    Controller-->>Frontend: JSON response
    Frontend-->>User: Display assets
```

## Database Schema

### Entity Relationship Diagram

```mermaid
erDiagram
    USERS ||--o{ ASSETS : owns
    
    USERS {
        int id PK
        varchar username UK
        varchar email UK
        varchar password
    }
    
    ASSETS {
        int id PK
        int user_id FK
        varchar name
        varchar type
        decimal quantity
        decimal buy_price
        decimal current_price
    }
```

### Table Descriptions

#### Users Table
- **Primary Key**: `id` (auto-increment)
- **Unique Constraints**: `username`, `email`
- **Password**: Stored as bcrypt hash (never plain text)

#### Assets Table
- **Primary Key**: `id` (auto-increment)
- **Foreign Key**: `user_id` references `users(id)`
- **Cascade Delete**: When a user is deleted, all their assets are deleted
- **Decimal Precision**: 
  - `quantity`: 15 digits, 6 decimal places
  - `buy_price`, `current_price`: 15 digits, 2 decimal places

## Security Architecture

### Authentication & Authorization

1. **Password Security**
   - Passwords hashed using bcrypt (cost factor: 10)
   - Never stored or transmitted in plain text
   - Password field excluded from JSON responses

2. **JWT Tokens**
   - Signed using HMAC-SHA256
   - Contains user ID and expiration time
   - Expires after 72 hours
   - Secret key stored in environment variable

3. **Middleware Protection**
   - All asset endpoints protected by `AuthMiddleware`
   - Validates token signature and expiration
   - Extracts user ID from token claims
   - Rejects requests with missing/invalid tokens

4. **CORS Configuration**
   - Configured to accept requests from frontend origin
   - Credentials allowed for cookie-based auth (future)
   - Specific allowed methods and headers

### Security Best Practices Implemented

- ✅ Environment variables for sensitive data
- ✅ Password hashing with bcrypt
- ✅ JWT token expiration
- ✅ CORS configuration
- ✅ SQL injection prevention (parameterized queries)
- ✅ User data isolation (queries filtered by user_id)

### Security Improvements Needed

- ⚠️ Rate limiting
- ⚠️ Input validation and sanitization
- ⚠️ HTTPS enforcement
- ⚠️ Token refresh mechanism
- ⚠️ Account lockout after failed attempts
- ⚠️ Email verification
- ⚠️ Password strength requirements

## API Design

### RESTful Principles

The API follows REST conventions:

| Method | Endpoint | Purpose |
|--------|----------|---------|
| POST | `/register` | Create new user |
| POST | `/login` | Authenticate user |
| GET | `/user` | Read user profile |
| GET | `/assets` | Read all assets |
| POST | `/assets` | Create new asset |
| PUT | `/assets/:id` | Update asset |
| DELETE | `/assets/:id` | Delete asset |

### Response Format

All responses use JSON format:

**Success:**
```json
{
  "data": { ... }
}
```

**Error:**
```json
{
  "error": "Error message"
}
```

### HTTP Status Codes

- `200 OK`: Successful GET, PUT, DELETE
- `201 Created`: Successful POST
- `400 Bad Request`: Invalid input
- `401 Unauthorized`: Authentication failed
- `404 Not Found`: Resource not found
- `500 Internal Server Error`: Server error

## Deployment Architecture

### Development Environment

```
┌─────────────────┐         ┌─────────────────┐
│   Frontend      │         │    Backend      │
│  localhost:5173 │────────▶│  localhost:8080 │
│   (Vite Dev)    │         │   (Go Server)   │
└─────────────────┘         └─────────────────┘
                                     │
                                     ▼
                            ┌─────────────────┐
                            │   PostgreSQL    │
                            │  localhost:5432 │
                            └─────────────────┘
```

### Production Environment (Recommended)

```
┌─────────────────┐
│   Load Balancer │
│   (HTTPS/SSL)   │
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼────┐
│ Web   │ │ API   │
│Server │ │Server │
│(Nginx)│ │ (Go)  │
└───────┘ └───┬───┘
              │
         ┌────▼────┐
         │Database │
         │(Postgres│
         │ + Backup│
         └─────────┘
```

## Scalability Considerations

### Current Limitations
- Single server instance
- No caching layer
- No database connection pooling limits
- No horizontal scaling support

### Future Improvements
1. **Caching**: Redis for session management and frequently accessed data
2. **Load Balancing**: Multiple backend instances behind a load balancer
3. **Database**: 
   - Read replicas for scaling reads
   - Connection pooling optimization
   - Database indexing on frequently queried fields
4. **CDN**: Static asset delivery
5. **Microservices**: Separate services for authentication, assets, market data

## Monitoring & Logging

### Current State
- Basic console logging in controllers
- No structured logging
- No monitoring/alerting

### Recommended Additions
1. **Logging**: Structured logging with levels (debug, info, warn, error)
2. **Monitoring**: Application performance monitoring (APM)
3. **Metrics**: Request count, response times, error rates
4. **Alerting**: Automated alerts for errors and performance issues
5. **Tracing**: Distributed tracing for request flows

## Development Workflow

### Local Development

1. **Backend Development**
   ```bash
   # Start PostgreSQL
   # Set environment variables in .env
   go run main.go
   ```

2. **Frontend Development**
   ```bash
   cd frontend
   npm run dev
   ```

3. **Database Changes**
   - Modify schema in `config/db.go`
   - Restart backend to apply changes
   - Consider migration tool for production

### Testing Strategy

**Unit Tests** (Recommended)
- Controller logic
- Middleware validation
- Utility functions

**Integration Tests** (Recommended)
- API endpoint testing
- Database operations
- Authentication flow

**E2E Tests** (Future)
- Complete user workflows
- Frontend-backend integration

## Configuration Management

### Environment Variables

Managed via `.env` file:
```env
DATABASE_URL=postgres://user:pass@host:port/db
JWT_SECRET=secret-key
```

### Configuration Files

- `go.mod`: Go dependencies
- `package.json`: Frontend dependencies
- `vite.config.js`: Vite build configuration

## Error Handling

### Backend Error Handling
- Database errors caught and returned as 500
- Validation errors returned as 400
- Authentication errors returned as 401
- Consistent error response format

### Frontend Error Handling
- API errors displayed to user
- Network errors handled gracefully
- Form validation before submission

## Performance Optimization

### Current Optimizations
- Vite for fast frontend builds
- Gin framework for high-performance routing
- PostgreSQL indexes on primary and foreign keys

### Future Optimizations
- Database query optimization
- API response caching
- Frontend code splitting
- Image optimization
- Lazy loading

## Conclusion

The FinTrack architecture provides a solid foundation for a personal finance tracking application. The clean separation of concerns, RESTful API design, and security-first approach make it maintainable and extensible for future enhancements.
