@echo off
REM NaijaExports Docker Quick Start Script for Windows

echo 🚀 NaijaExports Docker Setup
echo ============================
echo.

REM Check if Docker is installed
docker --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker is not installed. Please install Docker Desktop first.
    pause
    exit /b 1
)

REM Check if Docker Compose is installed
docker-compose --version >nul 2>&1
if %errorlevel% neq 0 (
    echo ❌ Docker Compose is not installed. Please install Docker Compose first.
    pause
    exit /b 1
)

echo ✅ Docker and Docker Compose are installed
echo.

REM Check if .env file exists
if not exist .env (
    echo 📝 Creating .env file from template...
    copy .env.example .env
    echo ✅ .env file created. Please edit it with your configuration.
    echo.
)

REM Ask user for environment
echo Select environment:
echo 1) Development
echo 2) Production
set /p env_choice="Enter choice (1-2): "

if "%env_choice%"=="2" (
    echo.
    echo 🔧 Setting up production environment...
    set COMPOSE_FILE=docker-compose.prod.yml
) else (
    echo.
    echo 🔧 Setting up development environment...
    set COMPOSE_FILE=docker-compose.yml
)

REM Build and start containers
echo.
echo 🏗️  Building Docker images...
docker-compose -f %COMPOSE_FILE% build

echo.
echo 🚀 Starting containers...
docker-compose -f %COMPOSE_FILE% up -d

REM Wait for services to be ready
echo.
echo ⏳ Waiting for services to be ready...
timeout /t 10 /nobreak >nul

REM Check if services are running
echo.
echo 📊 Service Status:
docker-compose -f %COMPOSE_FILE% ps

echo.
echo ✅ Setup complete!
echo.
echo 🌐 Access your application:
if "%env_choice%"=="2" (
    echo    Frontend: http://localhost
    echo    Backend API: http://localhost:8000
    echo    Admin Panel: http://localhost:8000/admin
) else (
    echo    Frontend: http://localhost
    echo    Backend API: http://localhost:8000
    echo    Admin Panel: http://localhost:8000/admin
)

echo.
echo 📝 Useful commands:
echo    View logs: docker-compose -f %COMPOSE_FILE% logs -f
echo    Stop services: docker-compose -f %COMPOSE_FILE% down
echo    Restart services: docker-compose -f %COMPOSE_FILE% restart
echo.
echo For more information, see DEPLOYMENT.md
pause