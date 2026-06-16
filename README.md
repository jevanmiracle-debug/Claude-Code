# LandscapePro - SaaS Site Analysis Platform

A commercial-grade SaaS platform for landscape architects and designers to perform comprehensive site analysis using uploaded Google Maps images with marked locations.

## Features

### Core Features (MVP)
- **Site Analysis Engine**: Analyzes marked Google Maps images to extract site information
- **Wind Analysis**: Detects good and bad wind zones with recommendations
- **Sun Path Analysis**: Calculates sun exposure patterns for each season
- **Boundary Detection**: Extracts land boundaries, areas, and access points
- **House Mass Placement**: Recommends optimal building placement and orientation
- **Neighbor Detection**: Identifies neighboring properties and privacy concerns
- **Views Analysis**: Analyzes scenic views and vistas from the property

### Business Model
- **Free Tier**: Up to 5 site analyses per month
- **Premium Tier**: Unlimited analyses, advanced features, PDF reports
- **Export Capabilities**: Download reports as PDF with full site analysis

## Tech Stack

### Frontend
- **Vue.js 3** - Reactive UI framework
- **Vite** - Fast build tool
- **Tailwind CSS** - Utility-first CSS framework
- **Axios** - HTTP client
- **Vue Router** - Client-side routing

### Backend
- **FastAPI** - Modern Python web framework
- **SQLAlchemy** - ORM for database management
- **PostgreSQL** - Relational database
- **OpenCV/PIL** - Image processing
- **NumPy** - Numerical computing

### Infrastructure
- **Docker** - Containerization
- **Docker Compose** - Multi-container orchestration
- **Vercel/Netlify** - Deployment platforms (recommended)

## Installation & Setup

### Prerequisites
- Docker & Docker Compose (for containerized setup)
- OR: Node.js 18+, Python 3.11+, PostgreSQL 15+

### Quick Start with Docker

```bash
# Clone the repository
git clone <repo-url>
cd Claude-Code

# Start all services
docker-compose up

# Access the application
# Frontend: http://localhost:3000
# Backend API: http://localhost:8000
# API Docs: http://localhost:8000/docs
```

### Manual Setup

#### Backend Setup
```bash
cd backend

# Create virtual environment
python3 -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Create .env file
cp .env.example .env
# Edit .env with your PostgreSQL credentials

# Run migrations (if using Alembic)
# alembic upgrade head

# Start server
uvicorn main:app --reload
```

#### Frontend Setup
```bash
cd frontend

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## API Endpoints

### Analysis Endpoints

**POST /api/analyze**
- Upload a marked Google Maps image for site analysis
- Parameters:
  - `file`: Image file (PNG, JPG, GIF - max 10MB)
  - `location_name`: Optional location name
- Returns: Analysis object with wind, sun, boundaries, house mass, neighbors, views

**GET /api/analysis/{analysis_id}**
- Retrieve a previously created site analysis
- Returns: Full analysis data

**GET /api/analyses**
- List all site analyses (limited to 10 for free tier)
- Returns: Array of analysis summaries

**GET /health**
- Health check endpoint
- Returns: Service status

## Database Schema

### Users Table
```sql
- id (PK)
- email (unique)
- name
- is_premium
- created_at
```

### SiteAnalysis Table
```sql
- id (PK)
- location_name
- image_data (binary)
- analysis_data (JSON)
- wind_zones (JSON)
- sun_path (JSON)
- boundaries (JSON)
- views (JSON)
- house_mass (JSON)
- neighbors (JSON)
- created_at
- updated_at
```

## Analysis Engine Details

### Wind Analysis
Analyzes wind patterns from the marked map areas:
- Good wind zones (beneficial exposure)
- Bad wind zones (requires protection)
- Seasonal variations
- Recommendations for windbreaks and landscape features

### Sun Path Analysis
Calculates sun position and exposure:
- Summer, winter, and spring/fall paths
- Peak UV/light hours
- Shade area recommendations
- Plant placement guidance

### Boundary Extraction
Identifies property boundaries:
- Perimeter and area estimation
- Access points and driveway locations
- Boundary features (walls, fences, tree lines)
- Elevation and slope analysis

### House Mass Placement
Recommends optimal building placement:
- Location based on views, wind, and sun
- Orientation for natural heating/cooling
- Setback requirements from boundaries
- Environmental impact considerations

### Views Analysis
Analyzes scenic views:
- Primary house views and vista corridors
- Garden focal points and sightlines
- Neighbor visibility and privacy concerns
- Street frontage and privacy screening needs

## Deployment Guide

### Deploy to Vercel (Frontend) & Railway (Backend)

#### Frontend
```bash
# Connect your GitHub repository to Vercel
# Vercel will auto-deploy on push to main branch
```

#### Backend
```bash
# Railway provides PostgreSQL and Python runtime support
# Set environment variables in Railway dashboard
# Connect to GitHub for auto-deployment
```

### Environment Variables

**Backend (.env)**
```
DATABASE_URL=postgresql://user:password@host/database
FRONTEND_URL=http://localhost:3000
DEBUG=False
JWT_SECRET=your-secret-key
STRIPE_KEY=your-stripe-key (for premium features)
```

**Frontend (.env.local)**
```
VITE_API_URL=https://your-backend-api.com/api
```

## Features Roadmap

### Phase 1 (Current MVP)
- ✓ Image upload and basic site analysis
- ✓ Wind, sun, boundary analysis
- ✓ House placement recommendations
- ✓ Neighbor detection
- ✓ Free tier with 5 analyses/month

### Phase 2
- [ ] PDF report generation
- [ ] Advanced visualization (3D models)
- [ ] Comparison of multiple sites
- [ ] Team collaboration features
- [ ] Payment integration (Stripe)

### Phase 3
- [ ] Google Maps API integration
- [ ] AI-powered recommendations
- [ ] Soil analysis integration
- [ ] Climate zone analysis
- [ ] Native plantings database

### Phase 4
- [ ] Mobile app (iOS/Android)
- [ ] AR visualization
- [ ] Real-time collaboration
- [ ] Integration with design tools
- [ ] White-label solutions

## Pricing Model

### Free Tier
- 5 site analyses per month
- Basic analysis features
- Limited export options

### Professional Tier ($29/month)
- Unlimited analyses
- Advanced visualizations
- PDF report generation
- Email support
- Analysis history (3 months)

### Enterprise Tier (Custom)
- All Professional features
- Priority support
- Custom integrations
- White-label options
- API access
- SLA guarantees

## Security Considerations

- Input validation on file uploads (size, format)
- Secure database credentials management
- CORS configuration for cross-origin requests
- Rate limiting on API endpoints
- User authentication (coming soon)
- Data encryption at rest and in transit
- GDPR compliance for data handling

## Testing

### Backend Tests
```bash
cd backend
pytest tests/ -v
```

### Frontend Tests
```bash
cd frontend
npm run test
```

## Contributing

1. Create a feature branch from `main`
2. Make your changes
3. Submit a pull request with detailed description
4. Code review and merge

## License

Commercial use - All rights reserved

## Support

For issues, feature requests, or support:
- GitHub Issues: Report bugs
- Email: support@landscapepro.com
- Documentation: See /docs

## Future Enhancements

### AI-Powered Features
- Machine learning for automatic property feature detection
- Recommendation engine for plant selection based on climate
- Automated neighbor property analysis

### Integrations
- Google Maps API for real-time location data
- Weather APIs for climate analysis
- Soil testing APIs for geotechnical data

### Analytics
- User behavior tracking
- Popular analysis patterns
- Industry benchmarking

## Credits

Built for landscape architects and designers looking for a modern, commercial-grade site analysis tool.