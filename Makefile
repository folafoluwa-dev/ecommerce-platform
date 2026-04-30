# NaijaExports Docker Makefile

.PHONY: help build up down restart logs clean migrate createsuperuser shell db-backup db-restore

# Default target
help:
	@echo "NaijaExports Docker Commands"
	@echo "============================"
	@echo ""
	@echo "Development:"
	@echo "  make build          - Build Docker images"
	@echo "  make up             - Start all services"
	@echo "  make down           - Stop all services"
	@echo "  make restart        - Restart all services"
	@echo "  make logs           - View logs from all services"
	@echo "  make clean          - Remove all containers and volumes"
	@echo ""
	@echo "Django Management:"
	@echo "  make migrate        - Run database migrations"
	@echo "  makesuperuser       - Create Django superuser"
	@echo "  make shell          - Open Django shell"
	@echo ""
	@echo "Database:"
	@echo "  make db-backup      - Backup database"
	@echo "  make db-restore     - Restore database from backup"
	@echo ""
	@echo "Production:"
	@echo "  make build-prod     - Build production images"
	@echo "  make up-prod        - Start production services"
	@echo "  make down-prod      - Stop production services"

# Build Docker images
build:
	docker-compose build

# Start all services
up:
	docker-compose up -d

# Stop all services
down:
	docker-compose down

# Restart all services
restart:
	docker-compose restart

# View logs
logs:
	docker-compose logs -f

# Clean up containers and volumes
clean:
	docker-compose down -v
	docker system prune -f

# Run migrations
migrate:
	docker-compose exec backend python manage.py migrate

# Create superuser
createsuperuser:
	docker-compose exec backend python manage.py createsuperuser

# Open Django shell
shell:
	docker-compose exec backend python manage.py shell

# Backup database
db-backup:
	@echo "Creating database backup..."
	docker-compose exec postgres pg_dump -U postgres store_db > backup_$$(date +%Y%m%d_%H%M%S).sql
	@echo "Backup completed"

# Restore database
db-restore:
	@echo "Restoring database from backup..."
	@read -p "Enter backup file name: " backup_file; \
	docker-compose exec -T postgres psql -U postgres store_db < $$backup_file
	@echo "Restore completed"

# Production build
build-prod:
	docker-compose -f docker-compose.prod.yml build

# Production up
up-prod:
	docker-compose -f docker-compose.prod.yml up -d

# Production down
down-prod:
	docker-compose -f docker-compose.prod.yml down

# Production logs
logs-prod:
	docker-compose -f docker-compose.prod.yml logs -f