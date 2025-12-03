# FinTrack Deployment Guide

This guide covers deploying the FinTrack application to production environments.

## Table of Contents

- [Prerequisites](#prerequisites)
- [Environment Setup](#environment-setup)
- [Database Setup](#database-setup)
- [Backend Deployment](#backend-deployment)
- [Frontend Deployment](#frontend-deployment)
- [Nginx Configuration](#nginx-configuration)
- [SSL/HTTPS Setup](#sslhttps-setup)
- [Monitoring & Maintenance](#monitoring--maintenance)

## Prerequisites

### Required Software

- **PostgreSQL** 12 or higher
- **Go** 1.25.3 or higher
- **Node.js** 18 or higher
- **Nginx** (for production web server)
- **Certbot** (for SSL certificates)

### Server Requirements

**Minimum:**
- 1 CPU core
- 1 GB RAM
- 20 GB storage

**Recommended:**
- 2+ CPU cores
- 2+ GB RAM
- 50+ GB storage

## Environment Setup

### 1. Create Production Environment File

Create `.env` file in the backend root:

```env
# Database Configuration
DATABASE_URL=postgres://fintrack_user:STRONG_PASSWORD@localhost:5432/fintrack_prod?sslmode=require

# JWT Secret (generate a strong random key)
JWT_SECRET=your-super-secret-key-min-32-characters-long

# Server Configuration
GIN_MODE=release
PORT=8080
```

### 2. Generate Secure JWT Secret

```bash
# Generate a secure random key
openssl rand -base64 32
```

Use this output as your `JWT_SECRET`.

## Database Setup

### 1. Install PostgreSQL

**Ubuntu/Debian:**
```bash
sudo apt update
sudo apt install postgresql postgresql-contrib
```

**CentOS/RHEL:**
```bash
sudo yum install postgresql-server postgresql-contrib
sudo postgresql-setup initdb
sudo systemctl start postgresql
sudo systemctl enable postgresql
```

### 2. Create Database and User

```bash
# Switch to postgres user
sudo -u postgres psql

# In PostgreSQL shell:
CREATE DATABASE fintrack_prod;
CREATE USER fintrack_user WITH ENCRYPTED PASSWORD 'STRONG_PASSWORD';
GRANT ALL PRIVILEGES ON DATABASE fintrack_prod TO fintrack_user;
\q
```

### 3. Configure PostgreSQL for Remote Access (if needed)

Edit `/etc/postgresql/[version]/main/postgresql.conf`:
```conf
listen_addresses = 'localhost'  # or '*' for all interfaces
```

Edit `/etc/postgresql/[version]/main/pg_hba.conf`:
```conf
# Add this line for local connections
host    fintrack_prod    fintrack_user    127.0.0.1/32    md5
```

Restart PostgreSQL:
```bash
sudo systemctl restart postgresql
```

### 4. Test Database Connection

```bash
psql -h localhost -U fintrack_user -d fintrack_prod
```

## Backend Deployment

### Option 1: Build and Run Manually

1. **Build the application**

```bash
cd /path/to/fintrack-backend
go build -o fintrack-backend main.go
```

2. **Create systemd service**

Create `/etc/systemd/system/fintrack-backend.service`:

```ini
[Unit]
Description=FinTrack Backend Service
After=network.target postgresql.service

[Service]
Type=simple
User=www-data
WorkingDirectory=/path/to/fintrack-backend
ExecStart=/path/to/fintrack-backend/fintrack-backend
Restart=on-failure
RestartSec=10
StandardOutput=syslog
StandardError=syslog
SyslogIdentifier=fintrack-backend

# Environment variables
Environment="GIN_MODE=release"

[Install]
WantedBy=multi-user.target
```

3. **Start the service**

```bash
sudo systemctl daemon-reload
sudo systemctl start fintrack-backend
sudo systemctl enable fintrack-backend
sudo systemctl status fintrack-backend
```

### Option 2: Using Docker

1. **Create Dockerfile**

Create `Dockerfile` in backend root:

```dockerfile
FROM golang:1.25.3-alpine AS builder

WORKDIR /app
COPY go.mod go.sum ./
RUN go mod download

COPY . .
RUN go build -o fintrack-backend main.go

FROM alpine:latest
RUN apk --no-cache add ca-certificates

WORKDIR /root/
COPY --from=builder /app/fintrack-backend .
COPY --from=builder /app/.env .

EXPOSE 8080
CMD ["./fintrack-backend"]
```

2. **Create docker-compose.yml**

```yaml
version: '3.8'

services:
  db:
    image: postgres:14-alpine
    environment:
      POSTGRES_DB: fintrack_prod
      POSTGRES_USER: fintrack_user
      POSTGRES_PASSWORD: ${DB_PASSWORD}
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  backend:
    build: .
    ports:
      - "8080:8080"
    depends_on:
      - db
    environment:
      DATABASE_URL: postgres://fintrack_user:${DB_PASSWORD}@db:5432/fintrack_prod?sslmode=disable
      JWT_SECRET: ${JWT_SECRET}
      GIN_MODE: release

volumes:
  postgres_data:
```

3. **Deploy with Docker Compose**

```bash
docker-compose up -d
```

## Frontend Deployment

### 1. Build the Frontend

```bash
cd frontend
npm install
npm run build
```

This creates a `dist` folder with optimized static files.

### 2. Configure API Base URL

Before building, update `frontend/src/api.js` to use production API URL:

```javascript
const API_BASE_URL = process.env.VITE_API_URL || 'https://api.yourdomain.com';
```

Create `frontend/.env.production`:
```env
VITE_API_URL=https://api.yourdomain.com
```

### 3. Deploy Static Files

Copy the `dist` folder to your web server:

```bash
sudo cp -r dist/* /var/www/fintrack/
sudo chown -R www-data:www-data /var/www/fintrack/
```

## Nginx Configuration

### 1. Install Nginx

```bash
sudo apt update
sudo apt install nginx
```

### 2. Create Nginx Configuration

Create `/etc/nginx/sites-available/fintrack`:

```nginx
# Backend API
server {
    listen 80;
    server_name api.yourdomain.com;

    location / {
        proxy_pass http://localhost:8080;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}

# Frontend
server {
    listen 80;
    server_name yourdomain.com www.yourdomain.com;

    root /var/www/fintrack;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # Cache static assets
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|woff|woff2|ttf|eot)$ {
        expires 1y;
        add_header Cache-Control "public, immutable";
    }
}
```

### 3. Enable the Configuration

```bash
sudo ln -s /etc/nginx/sites-available/fintrack /etc/nginx/sites-enabled/
sudo nginx -t
sudo systemctl restart nginx
```

## SSL/HTTPS Setup

### 1. Install Certbot

```bash
sudo apt install certbot python3-certbot-nginx
```

### 2. Obtain SSL Certificates

```bash
sudo certbot --nginx -d yourdomain.com -d www.yourdomain.com -d api.yourdomain.com
```

### 3. Auto-Renewal

Certbot automatically sets up renewal. Test it:

```bash
sudo certbot renew --dry-run
```

### 4. Update CORS Configuration

Update `routes/routes.go` to allow your production domain:

```go
AllowOrigins: []string{
    "http://localhost:5173",
    "https://yourdomain.com",
    "https://www.yourdomain.com",
},
```

## Security Hardening

### 1. Firewall Configuration

```bash
# Allow SSH, HTTP, and HTTPS
sudo ufw allow ssh
sudo ufw allow 'Nginx Full'
sudo ufw enable
```

### 2. Secure PostgreSQL

Edit `/etc/postgresql/[version]/main/pg_hba.conf`:
```conf
# Only allow local connections
local   all             all                                     peer
host    all             all             127.0.0.1/32            md5
```

### 3. Environment Variables Security

Ensure `.env` file has proper permissions:
```bash
chmod 600 .env
chown www-data:www-data .env
```

### 4. Regular Updates

```bash
# Set up automatic security updates
sudo apt install unattended-upgrades
sudo dpkg-reconfigure --priority=low unattended-upgrades
```

## Monitoring & Maintenance

### 1. Log Management

**Backend logs:**
```bash
sudo journalctl -u fintrack-backend -f
```

**Nginx logs:**
```bash
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

### 2. Database Backups

Create backup script `/usr/local/bin/backup-fintrack.sh`:

```bash
#!/bin/bash
BACKUP_DIR="/var/backups/fintrack"
DATE=$(date +%Y%m%d_%H%M%S)

mkdir -p $BACKUP_DIR

# Backup database
pg_dump -U fintrack_user fintrack_prod | gzip > $BACKUP_DIR/db_backup_$DATE.sql.gz

# Keep only last 7 days of backups
find $BACKUP_DIR -name "db_backup_*.sql.gz" -mtime +7 -delete
```

Make it executable:
```bash
sudo chmod +x /usr/local/bin/backup-fintrack.sh
```

Add to crontab (daily at 2 AM):
```bash
sudo crontab -e
# Add this line:
0 2 * * * /usr/local/bin/backup-fintrack.sh
```

### 3. Health Checks

Create a health check endpoint in your backend (add to `routes/routes.go`):

```go
r.GET("/health", func(c *gin.Context) {
    c.JSON(200, gin.H{"status": "healthy"})
})
```

### 4. Monitoring Tools (Optional)

Consider setting up:
- **Prometheus + Grafana**: Metrics and dashboards
- **Uptime Kuma**: Uptime monitoring
- **Sentry**: Error tracking

## Deployment Checklist

- [ ] PostgreSQL installed and configured
- [ ] Database created with secure credentials
- [ ] Backend built and running as systemd service
- [ ] Frontend built with production API URL
- [ ] Nginx configured for both frontend and backend
- [ ] SSL certificates obtained and configured
- [ ] CORS updated with production domains
- [ ] Firewall configured
- [ ] Database backups scheduled
- [ ] Logs configured and accessible
- [ ] Health checks working
- [ ] Environment variables secured
- [ ] DNS records configured
- [ ] Test all API endpoints
- [ ] Test frontend functionality

## Rollback Procedure

If deployment fails:

1. **Stop the new service:**
   ```bash
   sudo systemctl stop fintrack-backend
   ```

2. **Restore database backup:**
   ```bash
   gunzip < /var/backups/fintrack/db_backup_TIMESTAMP.sql.gz | psql -U fintrack_user fintrack_prod
   ```

3. **Revert to previous version:**
   ```bash
   cd /path/to/fintrack-backend
   git checkout previous-tag
   go build -o fintrack-backend main.go
   sudo systemctl start fintrack-backend
   ```

## Performance Optimization

### 1. Enable Gzip Compression

Add to Nginx configuration:
```nginx
gzip on;
gzip_vary on;
gzip_min_length 1024;
gzip_types text/plain text/css text/xml text/javascript application/javascript application/json;
```

### 2. Database Connection Pooling

Update `config/db.go`:
```go
DB.SetMaxOpenConns(25)
DB.SetMaxIdleConns(5)
DB.SetConnMaxLifetime(5 * time.Minute)
```

### 3. Add Database Indexes

```sql
CREATE INDEX idx_assets_user_id ON assets(user_id);
CREATE INDEX idx_users_email ON users(email);
```

## Troubleshooting

### Backend won't start
```bash
# Check logs
sudo journalctl -u fintrack-backend -n 50

# Check if port is in use
sudo netstat -tulpn | grep :8080

# Verify database connection
psql -h localhost -U fintrack_user -d fintrack_prod
```

### Frontend shows API errors
- Verify CORS configuration includes production domain
- Check Nginx proxy configuration
- Verify SSL certificates are valid
- Check backend logs for errors

### Database connection issues
- Verify PostgreSQL is running: `sudo systemctl status postgresql`
- Check connection string in `.env`
- Verify user permissions in PostgreSQL

## Scaling Considerations

### Horizontal Scaling

1. **Multiple Backend Instances:**
   - Use Nginx load balancing
   - Share JWT secret across instances
   - Use external session storage (Redis)

2. **Database Scaling:**
   - Set up read replicas
   - Use connection pooling
   - Consider managed database services

3. **CDN for Frontend:**
   - Use Cloudflare or AWS CloudFront
   - Cache static assets globally

## Support

For deployment issues:
1. Check logs first
2. Review this guide
3. Open an issue in the repository

---

**Last Updated:** 2025-11-26
