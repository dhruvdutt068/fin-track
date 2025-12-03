# FinTrack Quick Reference

Quick reference guide for common tasks and commands.

## 🚀 Quick Start

```bash
# Backend
go run main.go

# Frontend
cd frontend && npm run dev
```

## 📝 Environment Variables

```env
DATABASE_URL=postgres://user:pass@localhost:5432/fintrack?sslmode=disable
JWT_SECRET=your-secret-key
```

## 🔑 API Endpoints Quick Reference

### Authentication

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| POST | `/register` | ❌ | Register new user |
| POST | `/login` | ❌ | Login user |
| GET | `/user` | ✅ | Get user profile |

### Assets

| Method | Endpoint | Auth | Description |
|--------|----------|------|-------------|
| GET | `/assets` | ✅ | Get all assets |
| POST | `/assets` | ✅ | Create asset |
| PUT | `/assets/:id` | ✅ | Update asset |
| DELETE | `/assets/:id` | ✅ | Delete asset |

## 💾 Database Commands

```bash
# Create database
createdb fintrack

# Connect to database
psql -d fintrack

# Backup database
pg_dump fintrack > backup.sql

# Restore database
psql fintrack < backup.sql
```

## 🔧 Common Go Commands

```bash
# Install dependencies
go mod download

# Update dependencies
go get -u ./...

# Format code
go fmt ./...

# Lint code
go vet ./...

# Build
go build -o fintrack-backend

# Run tests
go test ./...

# Run with hot reload (requires air)
air
```

## ⚛️ Common Frontend Commands

```bash
# Install dependencies
npm install

# Run dev server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

## 🔐 JWT Token Usage

```bash
# Get token (after login/register)
TOKEN="your-jwt-token-here"

# Use in API calls
curl -H "Authorization: Bearer $TOKEN" http://localhost:8080/assets
```

## 📊 Example API Calls

### Register User
```bash
curl -X POST http://localhost:8080/register \
  -H "Content-Type: application/json" \
  -d '{
    "username": "john",
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Login
```bash
curl -X POST http://localhost:8080/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "john@example.com",
    "password": "password123"
  }'
```

### Get Assets
```bash
curl -X GET http://localhost:8080/assets \
  -H "Authorization: Bearer YOUR_TOKEN"
```

### Create Asset
```bash
curl -X POST http://localhost:8080/assets \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Apple Inc.",
    "type": "stock",
    "quantity": 10,
    "buy_price": 150.00,
    "current_price": 175.50
  }'
```

### Update Asset
```bash
curl -X PUT http://localhost:8080/assets/1 \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Apple Inc.",
    "type": "stock",
    "quantity": 15,
    "buy_price": 150.00,
    "current_price": 180.00
  }'
```

### Delete Asset
```bash
curl -X DELETE http://localhost:8080/assets/1 \
  -H "Authorization: Bearer YOUR_TOKEN"
```

## 🗄️ Database Schema Quick Reference

### Users Table
```sql
id       SERIAL PRIMARY KEY
username VARCHAR(50) UNIQUE NOT NULL
email    VARCHAR(100) UNIQUE NOT NULL
password VARCHAR(255) NOT NULL
```

### Assets Table
```sql
id            SERIAL PRIMARY KEY
user_id       INT NOT NULL (FK -> users.id)
name          VARCHAR(100) NOT NULL
type          VARCHAR(50) NOT NULL
quantity      DECIMAL(15,6) NOT NULL
buy_price     DECIMAL(15,2) NOT NULL
current_price DECIMAL(15,2) NOT NULL
```

## 🐛 Troubleshooting

### Backend won't start
```bash
# Check if port 8080 is in use
netstat -ano | findstr :8080

# Check database connection
psql -d fintrack

# Check environment variables
cat .env
```

### Frontend can't connect to backend
```bash
# Verify backend is running
curl http://localhost:8080

# Check CORS settings in routes/routes.go
# Ensure frontend URL is in AllowOrigins
```

### Database connection error
```bash
# Verify PostgreSQL is running
pg_isready

# Check connection string in .env
# Format: postgres://user:pass@host:port/dbname
```

## 📦 Project Structure

```
fintrack-backend/
├── config/              Database config
├── controllers/         Request handlers
├── middleware/          Auth middleware
├── models/              Data models
├── routes/              Route definitions
├── services/            Business logic
├── utils/               Utilities
├── frontend/            React app
│   └── src/
│       ├── pages/       Page components
│       ├── components/  UI components
│       └── api.js       API client
├── .env                 Environment vars
├── go.mod               Go dependencies
└── main.go              Entry point
```

## 🔄 Git Workflow

```bash
# Create feature branch
git checkout -b feature/my-feature

# Make changes and commit
git add .
git commit -m "feat: add new feature"

# Push to remote
git push origin feature/my-feature

# Update from main
git fetch origin
git rebase origin/main
```

## 🚀 Deployment Quick Steps

```bash
# 1. Build backend
go build -o fintrack-backend

# 2. Build frontend
cd frontend && npm run build

# 3. Set environment variables
export DATABASE_URL="..."
export JWT_SECRET="..."

# 4. Run backend
./fintrack-backend

# 5. Serve frontend (with nginx)
# Copy frontend/dist to /var/www/fintrack
```

## 📚 Documentation Files

- **README.md** - Project overview and setup
- **API_DOCUMENTATION.md** - Detailed API reference
- **ARCHITECTURE.md** - System architecture
- **DEPLOYMENT.md** - Deployment guide
- **CONTRIBUTING.md** - Contribution guidelines
- **QUICK_REFERENCE.md** - This file

## 🔗 Useful Links

- [Gin Documentation](https://gin-gonic.com/docs/)
- [React Documentation](https://react.dev/)
- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [JWT.io](https://jwt.io/) - JWT debugger

## 💡 Tips

- Use `air` for Go hot reload during development
- Use React DevTools for debugging frontend
- Keep `.env` file secure and never commit it
- Run `go fmt` and `npm run lint` before committing
- Test API endpoints with Postman or cURL
- Use PostgreSQL GUI tools like pgAdmin for database management

---

**Need more details?** Check the full documentation files listed above.
