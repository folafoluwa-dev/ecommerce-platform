#!/bin/bash

# NaijaExports Docker Quick Start Script

echo "🚀 NaijaExports Docker Setup"
echo "============================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    exit 1
fi

# Check if Docker Compose is installed
if ! command -v docker-compose &> /dev/null; then
    echo "❌ Docker Compose is not installed. Please install Docker Compose first."
    exit 1
fi

echo "✅ Docker and Docker Compose are installed"
echo ""

# Check if .env file exists
if [ ! -f .env ]; then
    echo "📝 Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env file created. Please edit it with your configuration."
    echo ""
fi

# Ask user for environment
echo "Select environment:"
echo "1) Development"
echo "2) Production"
read -p "Enter choice (1-2): " env_choice

if [ "$env_choice" = "2" ]; then
    echo ""
    echo "🔧 Setting up production environment..."
    COMPOSE_FILE="docker-compose.prod.yml"
else
    echo ""
    echo "🔧 Setting up development environment..."
    COMPOSE_FILE="docker-compose.yml"
fi

# Build and start containers
echo ""
echo "🏗️  Building Docker images..."
docker-compose -f $COMPOSE_FILE build

echo ""
echo "🚀 Starting containers..."
docker-compose -f $COMPOSE_FILE up -d

# Wait for services to be ready
echo ""
echo "⏳ Waiting for services to be ready..."
sleep 10

# Check if services are running
echo ""
echo "📊 Service Status:"
docker-compose -f $COMPOSE_FILE ps

echo ""
echo "✅ Setup complete!"
echo ""
echo "🌐 Access your application:"
if [ "$env_choice" = "2" ]; then
    echo "   Frontend: http://localhost"
    echo "   Backend API: http://localhost:8000"
    echo "   Admin Panel: http://localhost:8000/admin"
else
    echo "   Frontend: http://localhost"
    echo "   Backend API: http://localhost:8000"
    echo "   Admin Panel: http://localhost:8000/admin"
fi

echo ""
echo "📝 Useful commands:"
echo "   View logs: docker-compose -f $COMPOSE_FILE logs -f"
echo "   Stop services: docker-compose -f $COMPOSE_FILE down"
echo "   Restart services: docker-compose -f $COMPOSE_FILE restart"
echo ""
echo "For more information, see DEPLOYMENT.md"