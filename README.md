# FinTrack - Personal Finance & Investment Tracker

A full-stack web application for tracking personal investments and financial assets. Built with Go (Gin framework) for the backend and React for the frontend.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![Go](https://img.shields.io/badge/Go-1.25.3-00ADD8?logo=go)
![React](https://img.shields.io/badge/React-19.2.0-61DAFB?logo=react)

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
- [API Documentation](#api-documentation)
- [Environment Variables](#environment-variables)
- [Database Schema](#database-schema)
- [Authentication](#authentication)
- [Development](#development)

## ✨ Features

- **User Authentication**: Secure registration and login with JWT tokens
- **Asset Management**: Track stocks, cryptocurrencies, and mutual funds
- **Portfolio Overview**: View all your investments in one place
- **Real-time Updates**: Update asset prices and quantities
- **Secure API**: Protected routes with JWT authentication middleware
- **CORS Enabled**: Frontend-backend communication with proper CORS configuration

## 🛠 Tech Stack

### Backend
- **Language**: Go 1.25.3
- **Framework**: Gin Web Framework
- **Database**: PostgreSQL
- **ORM**: sqlx
- **Authentication**: JWT (JSON Web Tokens)
- **Password Hashing**: bcrypt
- **Environment Management**: godotenv

### Frontend
- **Framework**: React 19.2.0
- **Build Tool**: Vite 7.2.4
- **Routing**: React Router DOM 7.9.6
- **HTTP Client**: Axios 1.13.2
- **Styling**: CSS

## 📁 Project Structure

```
fintrack-backend/
├── config/
│   └── db.go                 # Database connection and schema initialization
├── controllers/
│   ├── auth_controller.go    # Authentication handlers (register, login, profile)
│   └── asset_controller.go   # Asset CRUD operations
├── middleware/
│   └── auth.go              # JWT authentication middleware
├── models/
│   ├── user.go              # User model
│   └── asset.go             # Asset model
├── routes/
│   └── routes.go            # API route definitions
├── services/
│   └── marketdata.go        # Market data services (placeholder)
├── utils/
│   ├── auth.go              # Authentication utilities
│   └── hash.go              # Password hashing utilities
├── frontend/
│   ├── src/
│   │   ├── pages/           # React pages (Login, Register, Dashboard, AssetForm)
│   │   ├── components/      # Reusable React components
│   │   ├── api.js           # Axios API configuration
│   │   ├── App.jsx          # Main App component
│   │   └── main.jsx         # Entry point
│   ├── package.json
│   └── vite.config.js
├── .env                     # Environment variables
├── go.mod                   # Go module dependencies
├── go.sum                   # Go module checksums
└── main.go                  # Application entry point
```

## 🚀 Getting Started

### Prerequisites

- Go 1.25.3 or higher
- PostgreSQL 12 or higher
- Node.js 18 or higher
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd fintrack-backend
   ```

2. **Set up environment variables**
   
   Create a `.env` file in the root directory:
   ```env
   DATABASE_URL=postgres://username:password@localhost:5432/fintrack?sslmode=disable
   JWT_SECRET=your-secret-key-here
   ```

3. **Install backend dependencies**
   ```bash
   go mod download
   ```

4. **Set up the database**
   
   The application will automatically create the required tables on startup. Ensure PostgreSQL is running and the database exists:
   ```bash
   createdb fintrack
   ```

5. **Install frontend dependencies**
   ```bash
   cd frontend
   npm install
   ```

### Running the Application

1. **Start the backend server**
   ```bash
   # From the root directory
   go run main.go
   ```
   The backend will start on `http://localhost:8080`

2. **Start the frontend development server**
   ```bash
   # In a new terminal, from the frontend directory
   cd frontend
   npm run dev
   ```
   The frontend will start on `http://localhost:5173`

3. **Access the application**
   
   Open your browser and navigate to `http://localhost:5173`

## 📚 API Documentation

### Base URL
```
http://localhost:8080
```

### Public Endpoints

#### Register User
```http
POST /register
Content-Type: application/json

{
  "username": "johndoe",
  "email": "john@example.com",
  "password": "securepassword"
}

Response: 201 Created
{
  "id": 1,
  "username": "johndoe",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

#### Login
```http
POST /login
Content-Type: application/json

{
  "email": "john@example.com",
  "password": "securepassword"
}

Response: 200 OK
{
  "id": 1,
  "username": "johndoe",
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Protected Endpoints

All protected endpoints require the `Authorization` header:
```
Authorization: Bearer <your-jwt-token>
```

#### Get User Profile
```http
GET /user
Authorization: Bearer <token>

Response: 200 OK
{
  "id": 1,
  "username": "johndoe",
  "email": "john@example.com"
}
```

#### Get Portfolio
```http
GET /portfolio
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Portfolio data"
}
```

#### Get All Assets
```http
GET /assets
Authorization: Bearer <token>

Response: 200 OK
[
  {
    "id": 1,
    "user_id": 1,
    "name": "Apple Inc.",
    "type": "stock",
    "quantity": 10.5,
    "buy_price": 150.00,
    "current_price": 175.50
  }
]
```

#### Create Asset
```http
POST /assets
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Bitcoin",
  "type": "crypto",
  "quantity": 0.5,
  "buy_price": 45000.00,
  "current_price": 50000.00
}

Response: 201 Created
{
  "id": 2,
  "user_id": 1,
  "name": "Bitcoin",
  "type": "crypto",
  "quantity": 0.5,
  "buy_price": 45000.00,
  "current_price": 50000.00
}
```

#### Update Asset
```http
PUT /assets/:id
Authorization: Bearer <token>
Content-Type: application/json

{
  "name": "Bitcoin",
  "type": "crypto",
  "quantity": 0.75,
  "buy_price": 45000.00,
  "current_price": 52000.00
}

Response: 200 OK
{
  "message": "Asset updated"
}
```

#### Delete Asset
```http
DELETE /assets/:id
Authorization: Bearer <token>

Response: 200 OK
{
  "message": "Asset deleted"
}
```

## 🔐 Environment Variables

| Variable | Description | Example |
|----------|-------------|---------|
| `DATABASE_URL` | PostgreSQL connection string | `postgres://user:pass@localhost:5432/fintrack?sslmode=disable` |
| `JWT_SECRET` | Secret key for JWT token signing | `your-super-secret-key-change-in-production` |

## 🗄 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
);
```

### Assets Table
```sql
CREATE TABLE assets (
    id SERIAL PRIMARY KEY,
    user_id INT NOT NULL,
    name VARCHAR(100) NOT NULL,
    type VARCHAR(50) NOT NULL,
    quantity DECIMAL(15, 6) NOT NULL,
    buy_price DECIMAL(15, 2) NOT NULL,
    current_price DECIMAL(15, 2) NOT NULL,
    FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
);
```

## 🔒 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. **Registration/Login**: Users receive a JWT token upon successful registration or login
2. **Token Storage**: The frontend stores the token in localStorage
3. **Token Expiration**: Tokens expire after 72 hours
4. **Protected Routes**: The backend validates tokens using middleware before accessing protected endpoints
5. **Token Format**: Tokens must be sent in the `Authorization` header as `Bearer <token>`

### Authentication Flow

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant DB
    
    Client->>API: POST /register or /login
    API->>DB: Verify credentials
    DB-->>API: User data
    API->>API: Generate JWT token
    API-->>Client: Return token + user info
    Client->>Client: Store token in localStorage
    Client->>API: GET /assets (with Bearer token)
    API->>API: Validate JWT token
    API->>DB: Fetch user's assets
    DB-->>API: Assets data
    API-->>Client: Return assets
```

## 💻 Development

### Building for Production

**Backend:**
```bash
go build -o fintrack-backend.exe
```

**Frontend:**
```bash
cd frontend
npm run build
```

### Running Tests

```bash
# Backend tests
go test ./...

# Frontend tests
cd frontend
npm run test
```

### Code Linting

**Backend:**
```bash
go fmt ./...
go vet ./...
```

**Frontend:**
```bash
cd frontend
npm run lint
```

## 🔧 CORS Configuration

The backend is configured to accept requests from the frontend running on `http://localhost:5173`. To modify this:

Edit `routes/routes.go`:
```go
AllowOrigins: []string{"http://localhost:5173", "https://your-production-domain.com"},
```

## 📝 Asset Types

The application supports the following asset types:
- `stock` - Stock market investments
- `crypto` - Cryptocurrency holdings
- `mutual fund` - Mutual fund investments

You can extend this by adding more types in your asset creation logic.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 🐛 Known Issues

- Portfolio endpoint is currently a placeholder and needs implementation
- Market data service is not yet implemented
- Real-time price updates need to be integrated

## 🚧 Future Enhancements

- [ ] Real-time market data integration
- [ ] Portfolio analytics and charts
- [ ] Transaction history tracking
- [ ] Multi-currency support
- [ ] Export data to CSV/PDF
- [ ] Mobile responsive design improvements
- [ ] Dark mode support
- [ ] Email notifications for price alerts

## 📞 Support

For issues and questions, please open an issue in the repository.

---

**Built with ❤️ using Go and React**
