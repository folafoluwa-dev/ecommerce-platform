# 🐳 NaijaExports Docker Setup

Quick and easy Docker deployment for the NaijaExports e-commerce platform.

## 🚀 Quick Start

### Option 1: Automated Setup

**Linux/Mac:**
```bash
chmod +x setup.sh
./setup.sh
```

**Windows:**
```cmd
setup.bat
```

### Option 2: Manual Setup

```bash
# Copy environment file
cp .env.example .env

# Start services
docker-compose up -d

# Access the application
# Frontend: http://localhost
# Backend: http://localhost:8000
# Admin: http://localhost:8000/admin
```

## 📋 Prerequisites

- Docker Desktop (Windows/Mac) or Docker Engine (Linux)
- Docker Compose
- 2GB RAM minimum
- 10GB free disk space

## 🏗️ Architecture

```
┌─────────────┐
│   Frontend  │ (React + Nginx)
│   :80       │
└──────┬──────┘
       │
       ├─────────────┐
       │             │
┌──────▼──────┐ ┌──▼──────────┐
│   Backend   │ │  PostgreSQL  │
│   :8000     │ │    :5432     │
└─────────────┘ └─────────────┘
```

## 🔧 Configuration

### Environment Variables

Edit `.env` file with your settings:

```env
# Database
DB_NAME=store_db
DB_USER=postgres
DB_PASSWORD=your_secure_password

# Django
DEBUG=False
SECRET_KEY=your_secret_key
ALLOWED_HOSTS=localhost
```

## 📝 Common Commands

### Using Makefile (Recommended)

```bash
make help           # Show all commands
make up             # Start services
make down           # Stop services
make logs           # View logs
make migrate        # Run migrations
makesuperuser       # Create admin user
```

### Using Docker Compose

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f

# Run migrations
docker-compose exec backend python manage.py migrate

# Create superuser
docker-compose exec backend python manage.py createsuperuser
```

## 🌐 Access Points

- **Frontend**: http://localhost
- **Backend API**: http://localhost:8000/api/
- **Admin Panel**: http://localhost:8000/admin
- **API Documentation**: http://localhost:8000/api/docs/

## 🔒 Production Deployment

```bash
# Use production configuration
docker-compose -f docker-compose.prod.yml up -d
```

**Important for Production:**
- Change default passwords
- Set strong SECRET_KEY
- Configure ALLOWED_HOSTS
- Enable HTTPS
- Set up regular backups
- Monitor logs

## 📊 Monitoring

### Check Service Status
```bash
docker-compose ps
```

### View Resource Usage
```bash
docker stats
```

### View Logs
```bash
# All services
docker-compose logs -f

# Specific service
docker-compose logs -f backend
```

## 🗄️ Database Management

### Backup
```bash
docker-compose exec postgres pg_dump -U postgres store_db > backup.sql
```

### Restore
```bash
docker-compose exec -T postgres psql -U postgres store_db < backup.sql
```

### Access Database
```bash
docker-compose exec postgres psql -U postgres store_db
```

## 🐛 Troubleshooting

### Services won't start
```bash
# Check logs
docker-compose logs

# Rebuild containers
docker-compose up -d --build
```

### Database connection issues
```bash
# Check database is running
docker-compose ps postgres

# Restart database
docker-compose restart postgres
```

### Permission issues
```bash
# Fix media permissions
docker-compose exec backend chown -R www-data:www-data /app/media
```

## 📦 Volumes

Persistent data is stored in Docker volumes:
- `postgres_data` - Database data
- `backend_media` - User uploaded files
- `backend_static` - Static files

## 🔄 Updates

```bash
# Pull latest changes
git pull

# Rebuild and restart
docker-compose up -d --build

# Run migrations
docker-compose exec backend python manage.py migrate
```

## 🧹 Cleanup

```bash
# Stop and remove containers
docker-compose down

# Remove volumes (WARNING: deletes data)
docker-compose down -v

# Clean up unused Docker resources
docker system prune -a
```

## 📚 Documentation

- [Full Deployment Guide](DEPLOYMENT.md) - Comprehensive deployment documentation
- [Docker Documentation](https://docs.docker.com/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)

## 🆘 Support

For issues:
1. Check logs: `docker-compose logs`
2. Verify services: `docker-compose ps`
3. Check configuration: `.env` file

## 📄 License

This Docker setup is part of the NaijaExports project.