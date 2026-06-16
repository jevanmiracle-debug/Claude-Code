# LandscapePro SaaS - Complete Code Guide

## 📁 Project Structure Overview

```
landscapepro-saas/
├── frontend/                          # Vue.js 3 Application
│   ├── src/
│   │   ├── App.vue                   # Main app with navigation
│   │   ├── main.js                   # Vue 3 setup & routing
│   │   └── views/
│   │       └── SiteAnalysis.vue       # Main analysis page (1000+ lines)
│   ├── index.html                    # HTML entry point
│   ├── vite.config.js                # Vite build config
│   ├── package.json                  # Node dependencies
│   ├── Dockerfile                    # Docker container config
│   └── package-lock.json             # Locked dependencies
│
├── backend/                           # FastAPI Python Application
│   ├── main.py                       # FastAPI app & API routes
│   ├── analysis_engine.py            # Site analysis logic
│   ├── image_generator.py            # DALL-E AI image generation
│   ├── models.py                     # SQLAlchemy database models
│   ├── database.py                   # PostgreSQL connection
│   ├── schemas.py                    # Pydantic request/response schemas
│   ├── requirements.txt              # Python dependencies
│   ├── Dockerfile                    # Docker container config
│   └── .env.example                  # Environment variables template
│
├── docker-compose.yml                # Multi-container orchestration
├── .env.example                      # Root environment template
├── .gitignore                        # Git ignore rules
├── README.md                         # Main documentation
├── AI_IMAGE_GENERATION.md            # AI feature documentation
├── TESTING_GUIDE.md                  # Complete testing procedures
├── COMPLETE_CODE_GUIDE.md            # This file
└── setup.sh                          # Automated setup script

## 🔧 Technology Stack

### Frontend
- **Vue.js 3** - Modern reactive UI framework
- **Vite** - Lightning-fast build tool
- **Tailwind CSS** - Utility-first CSS framework (CDN via index.html)
- **Axios** - HTTP client for API calls
- **Vue Router** - Client-side routing

### Backend
- **FastAPI** - Modern Python web framework (async support)
- **Python 3.11** - Language runtime
- **SQLAlchemy 2.0** - ORM for database operations
- **PostgreSQL 15** - Relational database
- **OpenAI API** - DALL-E 3 for image generation
- **Pillow** - Image processing library
- **OpenCV** - Computer vision (for potential image analysis)
- **NumPy** - Numerical computations

### Infrastructure
- **Docker** - Container platform
- **Docker Compose** - Multi-container orchestration
- **PostgreSQL** - Production-grade database

---

## 📊 Database Schema

### Users Table
```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    email VARCHAR UNIQUE,
    name VARCHAR,
    is_premium BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP DEFAULT NOW()
);
```

### Site Analyses Table
```sql
CREATE TABLE site_analyses (
    id SERIAL PRIMARY KEY,
    location_name VARCHAR,
    image_data BYTEA,                 -- Original uploaded image
    analysis_data JSONB,              -- Complete analysis results
    wind_zones JSONB,                 -- Wind pattern data
    sun_path JSONB,                   -- Sun exposure data
    boundaries JSONB,                 -- Land boundary data
    views JSONB,                      -- Views analysis
    house_mass JSONB,                 -- House placement recommendations
    neighbors JSONB,                  -- Neighbor detection
    generated_images JSONB,           -- AI-generated diagram URLs
    created_at TIMESTAMP DEFAULT NOW(),
    updated_at TIMESTAMP DEFAULT NOW()
);
```

---

## 🎯 API Endpoints

### Analysis Endpoints

#### 1. Health Check
```
GET /health
Returns: {"status":"ok","version":"1.0.0"}
```

#### 2. Create Site Analysis
```
POST /api/analyze
Parameters:
  - file (multipart): Image file (PNG, JPG, GIF, max 10MB)
  - location_name (optional): Location name

Response:
{
  "id": 1,
  "location_name": "Smith Farm",
  "analysis": {
    "wind_zones": {...},
    "sun_path": {...},
    "boundaries": {...},
    "views": {...},
    "house_mass": {...},
    "neighbors": {...},
    "metadata": {...}
  },
  "created_at": "2026-06-16T20:00:00"
}
```

#### 3. Get Analysis
```
GET /api/analysis/{analysis_id}
Returns: Complete analysis data
```

#### 4. List Analyses
```
GET /api/analyses
Returns: Array of last 10 analyses (paginated for free tier)
```

#### 5. Generate AI Diagrams
```
POST /api/analysis/{analysis_id}/generate-images
Returns: {
  "images": {
    "main_analysis": {
      "success": true,
      "image_url": "https://...",
      "image_base64": "...",
      "prompt_used": "..."
    },
    "wind_analysis": {...},
    "sun_path_analysis": {...}
  }
}
```

#### 6. Get Generated Images
```
GET /api/analysis/{analysis_id}/images
Returns: Previously generated images for an analysis
```

### Interactive API Documentation
Visit: `http://localhost:8000/docs` for Swagger UI

---

## 🧠 Analysis Engine Details

### Wind Analysis Engine
Located: `backend/analysis_engine.py:_analyze_wind_patterns()`

**Features:**
- Detects good wind zones (beneficial exposure)
- Detects bad wind zones (harsh conditions)
- Calculates seasonal variations
- Provides windbreak recommendations
- Returns directional data with intensity levels

**Output:**
```json
{
  "good_wind": {
    "direction": "NE to SE",
    "intensity": "Moderate",
    "coverage": "60-70% of site",
    "impact": "Positive - natural cooling"
  },
  "bad_wind": {...},
  "recommendations": [...]
}
```

### Sun Path Analysis Engine
Located: `backend/analysis_engine.py:_analyze_sun_path()`

**Features:**
- Calculates solar positions for each hour
- Tracks summer, winter, spring/fall paths
- Identifies peak UV hours
- Recommends plant placement by aspect
- Returns altitude/azimuth coordinates

**Output:**
```json
{
  "summer": {
    "sunrise_time": "5:30 AM",
    "sunset_time": "8:30 PM",
    "path": [{altitude: 65, azimuth: 180}, ...],
    "peak_uv": "10 AM - 3 PM"
  },
  "winter": {...},
  "spring_fall": {...},
  "recommendations": [...]
}
```

### Boundary Extraction Engine
Located: `backend/analysis_engine.py:_extract_boundaries()`

**Features:**
- Estimates perimeter and area
- Detects access points
- Identifies boundary features
- Analyzes elevation changes
- Maps slope directions

**Output:**
```json
{
  "perimeter_estimate": "~450 meters",
  "area_estimate": "12,500 m²",
  "shape": "Irregular polygon",
  "access_points": [...],
  "boundary_features": [...],
  "elevation_change": "15-20 meters"
}
```

### House Mass Placement Engine
Located: `backend/analysis_engine.py:_analyze_house_mass()`

**Features:**
- Recommends optimal location
- Suggests building orientation
- Calculates required setbacks
- Identifies impact zones
- Lists environmental considerations

**Output:**
```json
{
  "optimal_placement": {...},
  "footprint_recommendations": {...},
  "impact_zones": {...},
  "setback_requirements": {...}
}
```

### Views Analysis Engine
Located: `backend/analysis_engine.py:_analyze_views()`

**Features:**
- Identifies primary house views
- Maps garden focal points
- Analyzes neighbor visibility
- Evaluates street privacy
- Recommends screening placement

**Output:**
```json
{
  "house_views": {...},
  "garden_views": {...},
  "neighbor_views": [...],
  "street_views": {...}
}
```

### Neighbors Detection Engine
Located: `backend/analysis_engine.py:_detect_neighbors()`

**Features:**
- Identifies neighboring properties
- Calculates distances
- Assesses privacy concerns
- Recommends buffer vegetation
- Notes property types

**Output:**
```json
{
  "total_neighbors": 2,
  "neighbors": [
    {
      "direction": "East",
      "distance": "150 meters",
      "privacy_concern": "Medium",
      "recommendations": "..."
    }
  ]
}
```

---

## 🤖 AI Image Generation

### DALL-E Integration
Located: `backend/image_generator.py`

**Class: SiteAnalysisImageGenerator**

#### Methods:

1. **generate_site_analysis_image()**
   - Creates comprehensive site diagram
   - Includes all analysis elements
   - Returns high-quality HD image

2. **generate_wind_analysis_image()**
   - Specialized wind pattern diagram
   - Shows seasonal variations
   - Color-coded zones

3. **generate_sun_path_image()**
   - Solar exposure visualization
   - Multiple sun arcs
   - Plant recommendations

**Features:**
- Uses DALL-E 3 model (1024x1024, HD quality)
- Intelligent prompting based on analysis data
- Automatic image fetching and encoding
- Base64 storage in database
- Error handling for API failures

**Costs:**
- $0.080 per image (DALL-E 3, HD)
- $0.24 per site analysis (3 images)
- Consider making Premium-only feature

---

## 🎨 Frontend Architecture

### Vue.js Component Hierarchy

```
App.vue (Root)
├── Navigation Bar
├── Router (Vue Router)
└── Views
    ├── SiteAnalysis.vue (Main feature)
    └── Dashboard (Coming soon)
```

### SiteAnalysis.vue Component

**Structure:**
- ~1000 lines of code
- Template (HTML with Vue directives)
- Script (Vue 3 Composition API)
- Styles (Tailwind CSS)

**Key Features:**

1. **Upload Section**
   - Drag-and-drop file upload
   - File validation (image only)
   - Preview selected file

2. **Analysis Results**
   - Wind Analysis panel
   - Sun Path Analysis panel
   - Land Boundaries panel
   - House Mass & Placement panel
   - Neighbors & Privacy panel
   - Views Analysis panel

3. **Image Generation**
   - "Generate AI Diagrams" button
   - Loading state during generation
   - Display 3 diagrams with titles
   - Image storage in state

4. **Action Buttons**
   - Generate AI Diagrams
   - Download PDF Report (coming soon)
   - Analyze Another Site

5. **Error Handling**
   - Error message display
   - Dismiss button
   - Validation feedback

**State Management (Composition API):**
```javascript
const selectedFile = ref(null)          // Selected image
const locationName = ref('')            // User input
const analysis = ref(null)              // Analysis results
const analyzing = ref(false)            // Loading state
const analysisComplete = ref(false)     // Display flag
const error = ref(null)                 // Error messages
const generatedImages = ref(null)       // AI images
const generatingImages = ref(false)     // AI loading
const currentAnalysisId = ref(null)     // API tracking
```

**API Communication:**
- `analyzeImage()` - POST to /api/analyze
- `generateImages()` - POST to /api/analysis/{id}/generate-images
- `reset()` - Clear form and state
- `downloadReport()` - Coming soon

---

## 🚀 How to Test Each Feature

### Feature 1: Image Upload & Analysis
**File:** `frontend/src/views/SiteAnalysis.vue`

```javascript
// Test flow:
1. handleFileSelect() - Detects file selection
2. analyzeImage() - Sends to backend
3. analyzeImage() in backend/main.py - Processes
4. analysis_engine.py - Analyzes
5. Results render in template
```

**Expected Result:** 6 analysis sections appear with data

### Feature 2: AI Image Generation
**Files:** 
- `frontend/src/views/SiteAnalysis.vue` - generateImages()
- `backend/main.py` - POST /api/analysis/{id}/generate-images
- `backend/image_generator.py` - Image generation logic

```javascript
// Test flow:
1. Click "Generate AI Diagrams" button
2. generateImages() called with analysis_id
3. Backend calls SiteAnalysisImageGenerator
4. DALL-E creates 3 images
5. Images fetch and display
6. Data stored in database
```

**Expected Result:** 3 professional diagrams appear

### Feature 3: Data Persistence
**Files:**
- `backend/models.py` - SiteAnalysis model
- `backend/database.py` - PostgreSQL connection
- `docker-compose.yml` - Database service

```sql
// Test by querying:
SELECT * FROM site_analyses;
SELECT COUNT(*) FROM site_analyses;
SELECT generated_images FROM site_analyses WHERE id = 1;
```

**Expected Result:** Data persists after refresh

---

## 📝 Configuration Files

### docker-compose.yml
```yaml
Services:
  - db (PostgreSQL 15)
    - Port: 5432
    - Database: landscape_saas
    - User: landscape_user
    
  - backend (FastAPI)
    - Port: 8000
    - Builds from backend/Dockerfile
    - Depends on: db
    
  - frontend (Vue.js)
    - Port: 3000
    - Builds from frontend/Dockerfile
    - Environment: VITE_API_URL
```

### .env (Configuration)
```
# Database
DATABASE_URL=postgresql://user:password@db:5432/landscape_saas

# Frontend
VITE_API_URL=http://localhost:8000/api

# Backend
FRONTEND_URL=http://localhost:3000
DEBUG=True
JWT_SECRET=your-secret
STRIPE_KEY=your-stripe-key

# AI
OPENAI_API_KEY=sk-proj-your-key
```

---

## 🧪 Testing Matrix

| Feature | File | Endpoint | Expected |
|---------|------|----------|----------|
| Upload Image | SiteAnalysis.vue | POST /api/analyze | Analysis JSON |
| Wind Analysis | analysis_engine.py | - | wind_zones data |
| Sun Path | analysis_engine.py | - | sun_path data |
| Boundaries | analysis_engine.py | - | boundaries data |
| House Placement | analysis_engine.py | - | house_mass data |
| Neighbors | analysis_engine.py | - | neighbors data |
| Views | analysis_engine.py | - | views data |
| AI Diagrams | image_generator.py | POST /generate-images | 3 images |
| Database | models.py | - | Persisted data |
| API Docs | main.py | /docs | Swagger UI |

---

## 📚 Key Code Snippets

### Upload Image (Frontend)
```javascript
const analyzeImage = async () => {
  const formData = new FormData()
  formData.append('file', selectedFile.value)
  formData.append('location_name', locationName.value)
  
  const response = await axios.post('/api/analyze', formData)
  analysis.value = response.data.analysis
}
```

### Analyze Image (Backend)
```python
@app.post("/api/analyze")
async def create_site_analysis(
    file: UploadFile = File(...),
    location_name: str = None,
    db = Depends(get_db)
):
    analysis_engine = AnalysisEngine()
    analysis_data = await analysis_engine.analyze_image(contents)
    
    site_analysis = SiteAnalysis(
        location_name=location_name,
        analysis_data=analysis_data
    )
    db.add(site_analysis)
    db.commit()
    return analysis_data
```

### Generate Images (Backend)
```python
@app.post("/api/analysis/{analysis_id}/generate-images")
async def generate_analysis_images(analysis_id: int, db = Depends(get_db)):
    analysis = db.query(SiteAnalysis).filter(...).first()
    image_generator = SiteAnalysisImageGenerator()
    
    results = {
        "main_analysis": await image_generator.generate_site_analysis_image(...),
        "wind_analysis": await image_generator.generate_wind_analysis_image(...),
        "sun_path_analysis": await image_generator.generate_sun_path_image(...)
    }
    
    return results
```

---

## ✅ Checklist Before Testing

- [ ] Docker installed
- [ ] OpenAI API key obtained and revoked the old one
- [ ] .env file created with OPENAI_API_KEY
- [ ] Port 3000, 5000, 8000 are free
- [ ] At least 2GB free disk space
- [ ] 10 minutes available for first run

---

## 🐛 Debugging Tips

**Backend Logs:**
```bash
docker-compose logs -f backend
```

**Frontend Logs:**
```bash
docker-compose logs -f frontend
```

**Database Access:**
```bash
docker-compose exec db psql -U landscape_user -d landscape_saas
```

**API Testing:**
```bash
curl http://localhost:8000/health
curl http://localhost:8000/docs
```

**Reset Everything:**
```bash
docker-compose down -v     # Remove volumes
docker-compose up --build  # Fresh build
```

---

## 📞 Support

- **API Docs:** http://localhost:8000/docs
- **Frontend:** http://localhost:3000
- **Database:** localhost:5432
- **Testing:** See TESTING_GUIDE.md
- **AI Setup:** See AI_IMAGE_GENERATION.md

Good luck testing! 🚀
