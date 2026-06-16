#!/bin/bash

# LandscapePro SaaS - Quick Setup Script
# This script sets up the development environment and starts the application

set -e

echo "🌿 LandscapePro SaaS - Setup & Testing"
echo "======================================"
echo ""

# Check if Docker is installed
if ! command -v docker &> /dev/null; then
    echo "❌ Docker is not installed. Please install Docker first."
    echo "   Visit: https://www.docker.com/products/docker-desktop"
    exit 1
fi

echo "✓ Docker is installed"

# Check if docker-compose is available
if ! command -v docker-compose &> /dev/null; then
    echo "❌ docker-compose is not installed."
    exit 1
fi

echo "✓ docker-compose is available"
echo ""

# Create .env file if it doesn't exist
if [ ! -f "backend/.env" ]; then
    echo "📝 Creating backend/.env from template..."
    cp backend/.env.example backend/.env
    echo "⚠️  IMPORTANT: Edit backend/.env and add your OpenAI API key:"
    echo "   OPENAI_API_KEY=sk-proj-your-actual-key-here"
    echo ""
    echo "Get a key from: https://platform.openai.com/account/api-keys"
    echo ""
fi

# Ask user if they have set the API key
read -p "Have you added your OpenAI API key to backend/.env? (y/n) " -n 1 -r
echo
if [[ ! $REPLY =~ ^[Yy]$ ]]; then
    echo "⚠️  Please edit backend/.env first and add your OpenAI API key"
    echo "   Then run this script again"
    exit 1
fi

echo ""
echo "🚀 Starting LandscapePro services..."
echo "   This may take 2-3 minutes on first run"
echo ""

# Pull latest images
echo "📥 Pulling Docker images..."
docker-compose pull 2>/dev/null || true

# Build images
echo "🔨 Building Docker images..."
docker-compose build --no-cache

# Start services
echo ""
echo "▶️  Starting services..."
docker-compose up -d

# Wait for services to be ready
echo ""
echo "⏳ Waiting for services to start..."
sleep 5

# Check if services are running
echo ""
echo "🔍 Checking service health..."

# Check backend
if curl -s http://localhost:8000/health > /dev/null 2>&1; then
    echo "✓ Backend API is running on http://localhost:8000"
else
    echo "⏳ Backend still starting... (this can take up to 30 seconds)"
    for i in {1..30}; do
        if curl -s http://localhost:8000/health > /dev/null 2>&1; then
            echo "✓ Backend API is now running"
            break
        fi
        sleep 1
    done
fi

# Check frontend
if curl -s http://localhost:3000 > /dev/null 2>&1; then
    echo "✓ Frontend is running on http://localhost:3000"
else
    echo "⏳ Frontend starting..."
fi

echo ""
echo "======================================"
echo "✅ Setup Complete!"
echo "======================================"
echo ""
echo "🌐 Open your browser and go to:"
echo "   http://localhost:3000"
echo ""
echo "📚 View API documentation:"
echo "   http://localhost:8000/docs"
echo ""
echo "📖 Testing guide:"
echo "   See TESTING_GUIDE.md"
echo ""
echo "🛑 To stop the services, run:"
echo "   docker-compose down"
echo ""
echo "📝 To view logs, run:"
echo "   docker-compose logs -f"
echo ""
echo "🚀 Happy testing!"
