# NaijaExports - Docker Deployment Guide

This guide will help you deploy the NaijaExports e-commerce application using Docker and Docker Compose.

## Prerequisites

- Docker installed (version 20.10+)
- Docker Compose installed (version 2.0+)
- At least 2GB RAM available
- 10GB free disk space

## Quick Start

### Development Environment

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd e-commerce
   ```

2. **Start the application**
   ```bash
   docker-compose up -d
   ```

3. **Access the application**
   - Frontend: http://localhost
   - Backend API: http://localhost:8000
   - Admin Panel: http://localhost:8000/admin

### Production Environment

1. **Configure environment variables**
   ```bash
   cp .env.example .env.production
   # Edit .env.production with your production values
   ```

2. **Start production containers**
   ```bash
   docker-compose -f docker-compose.prod.yml up -d
   ```

## Architecture

The application consists of three main services:

### 1. PostgreSQL Database
- **Image**: postgres:15-alpine
- **Port**: 5432
- **Volume**: postgres_data (persistent storage)
- **Purpose**: Stores all application data

### 2. Django Backend
- **Port**: 8000
- **Workers**: 3 Gunicorn workers
- **Volumes**: 
  - backend_media (user uploads)
  - backend_static (static files)
- **Purpose**: REST API and admin interface

### 3. React Frontend
- **Port**: 80
- **Server**: Nginx
- **Purpose**: User interface and client-side routing

## Configuration Files

### Environment Variables

Create a `.env` file in the root directory:

```env
# Database
DB_NAME=store_db
DB_USER=postgres
DB_PASSWORD=your_secure_password
DB_HOST=postgres
DB_PORT=5432

# Django
DEBUG=False
SECRET_KEY=your_very_secure_secret_key
ALLOWED_HOSTS=yourdomain.com,www.yourdomain.com

# Email (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=465
EMAIL_USE_SSL=True
EMAIL_HOST_USER=your_email@gmail.com
EMAIL_HOST_PASSWORD=your_app_password
```

### Docker Compose Files

- `docker-compose.yml` - Development configuration
- `docker-compose.prod.yml` - Production configuration

## Common Commands

### Development

```bash
# Start all services
docker-compose up -d

# Stop all services
docker-compose down

# View logs
docker-compose logs -f

# Restart specific service
docker-compose restart backend

# Rebuild and start
docker-compose up -d --build

# Run Django migrations
docker-compose exec backend python manage.py migrate

# Create superuser
docker-compose exec backend python manage.py createsuperuser

# Access Django shell
docker-compose exec backend python manage.py shell
```

### Production

```bash
# Start production services
docker-compose -f docker-compose.prod.yml up -d

# Stop production services
docker-compose -f docker-compose.prod.yml down

# View production logs
docker-compose -f docker-compose.prod.yml logs -f

# Backup database
docker-compose exec postgres pg_dump -U postgres store_db > backup.sql

# Restore database
docker-compose exec -T postgres psql -U postgres store_db < backup.sql
```

## Troubleshooting

### Database Connection Issues

If the backend can't connect to the database:

1. Check if PostgreSQL is running:
   ```bash
   docker-compose ps postgres
   ```

2. Check database logs:
   ```bash
   docker-compose logs postgres
   ```

3. Verify environment variables in backend container:
   ```bash
   docker-compose exec backend env | grep DB_
   ```

### Frontend Not Loading

1. Check if frontend container is running:
   ```bash
   docker-compose ps frontend
   ```

2. Check nginx logs:
   ```bash
   docker-compose logs frontend
   ```

3. Verify backend API is accessible:
   ```bash
   curl http://localhost:8000/api/
   ```

### Permission Issues with Media Files

If you encounter permission issues with uploaded files:

```bash
# Fix media directory permissions
docker-compose exec backend chown -R www-data:www-data /app/media
```

## Security Considerations

### Production Security Checklist

- [ ] Change default database password
- [ ] Set strong SECRET_KEY in production
- [ ] Configure ALLOWED_HOSTS properly
- [ ] Enable HTTPS (use reverse proxy like Nginx)
- [ ] Set up regular database backups
- [ ] Configure firewall rules
- [ ] Monitor container logs
- [ ] Keep Docker images updated

### SSL/HTTPS Setup

For production, you should use a reverse proxy with SSL:

```nginx
server {
    listen 443 ssl http2;
    server_name yourdomain.com;

    ssl_certificate /path/to/cert.pem;
    ssl_certificate_key /path/to/key.pem;

    location / {
        proxy_pass http://frontend:80;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /api/ {
        proxy_pass http://backend:8000;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
    }

    location /media/ {
        proxy_pass http://backend:8000;
        proxy_set_header Host $host;
    }

    location /static/ {
        proxy_pass http://backend:8000;
        proxy_set_header Host $host;
    }
}
```

## Backup and Restore

### Database Backup

```bash
# Automated backup script
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
docker-compose exec postgres pg_dump -U postgres store_db > backup_$DATE.sql
```

### Media Files Backup

```bash
# Backup media directory
docker run --rm -v naijaexports_backend_media:/data -v $(pwd):/backup alpine tar czf /backup/media_backup_$(date +%Y%m%d).tar.gz -C /data .
```

## Monitoring

### Health Checks

The docker-compose configuration includes health checks for the database:

```bash
# Check service health
docker-compose ps
```

### Log Monitoring

```bash
# Follow all logs
docker-compose logs -f

# Follow specific service logs
docker-compose logs -f backend
```

## Scaling

### Horizontal Scaling

To scale the backend service:

```bash
# Scale to 5 backend instances
docker-compose up -d --scale backend=5
```

Note: You'll need a load balancer for horizontal scaling in production.

## Performance Optimization

### Database Optimization

1. **Connection Pooling**: Configure Django to use connection pooling
2. **Indexing**: Ensure database tables are properly indexed
3. **Query Optimization**: Use Django Debug Toolbar in development

### Frontend Optimization

1. **CDN**: Serve static assets through a CDN
2. **Caching**: Implement Redis for session and data caching
3. **Compression**: Enable gzip compression (already configured in nginx)

## Updates and Maintenance

### Updating the Application

```bash
# Pull latest changes
git pull

# Rebuild and restart
docker-compose up -d --build

# Run migrations
docker-compose exec backend python manage.py migrate
```

### Cleaning Up

```bash
# Remove stopped containers
docker container prune

# Remove unused images
docker image prune -a

# Remove unused volumes
docker volume prune
```

## Support

For issues and questions:
- Check Docker logs: `docker-compose logs`
- Verify service status: `docker-compose ps`
- Test database connection: `docker-compose exec backend python manage.py dbshell`

## License

This deployment guide is part of the NaijaExports project.