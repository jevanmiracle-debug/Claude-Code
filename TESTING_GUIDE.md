# LandscapePro SaaS - Testing Guide

Complete guide for testing all features of the landscape site analysis platform.

## Prerequisites

- Docker & Docker Compose installed
- OpenAI API key (for AI image generation)
- A web browser (Chrome, Firefox, Safari)
- Sample Google Maps screenshot (JPG/PNG image file)

## Quick Start - Run Everything

### Step 1: Set Up Environment Variables

```bash
# Copy environment template
cp backend/.env.example backend/.env

# Edit backend/.env and add your OpenAI API key
# OPENAI_API_KEY=sk-proj-your-actual-key-here
```

### Step 2: Start All Services

```bash
# Start Docker containers (this will take 2-3 minutes on first run)
docker-compose up

# You should see:
# ✓ PostgreSQL database running on port 5432
# ✓ Backend API running on port 8000
# ✓ Frontend running on port 3000
```

### Step 3: Access the Application

Open your browser and go to:
```
http://localhost:3000
```

You should see the LandscapePro interface with a navigation bar.

---

## Test Scenarios

### Test 1: Upload & Analyze a Site

#### Steps:
1. Click **"New Analysis"** in the top navigation
2. Enter a location name (e.g., "Smith Family Farm - Maine")
3. Click in the upload area and select a landscape/map image (JPG/PNG)
4. Click **"Analyze Image"** button
5. Wait for analysis to complete (~5-10 seconds)

#### Expected Results:
✓ Analysis completes without errors
✓ Six analysis sections appear:
  - Wind Analysis (green/red zones)
  - Sun Path Analysis (summer/winter/spring)
  - Land Boundaries (perimeter, area, features)
  - House Mass & Placement (optimal location)
  - Neighbors & Privacy (nearby properties)
  - Views Analysis (scenic vistas)
✓ All data displays correctly

#### What to Check:
- [ ] File upload works
- [ ] Analysis completes successfully
- [ ] No errors in browser console
- [ ] All sections render properly
- [ ] Wind zones have direction and coverage data
- [ ] Sun path shows times and paths
- [ ] Boundaries show measurements

---

### Test 2: Generate AI Diagrams

#### Prerequisites:
- Complete Test 1 first
- Valid OpenAI API key in `.env`

#### Steps:
1. Scroll down after analysis completes
2. Click **"Generate AI Diagrams"** button
3. Wait for image generation (~30-60 seconds)

#### Expected Results:
✓ Loading spinner appears
✓ Three diagrams generate:
  1. Comprehensive Site Analysis Diagram
  2. Wind Pattern Analysis Diagram
  3. Sun Path Analysis Diagram
✓ Images display with clear visual elements
✓ No API errors in browser console

#### What to Check:
- [ ] "Generate AI Diagrams" button appears
- [ ] Loading state shows during generation
- [ ] Images load successfully
- [ ] Images show professional diagrams
- [ ] No API key errors in console
- [ ] Images are stored (refresh page, they're still there)

#### Troubleshooting:
If images don't generate:
1. Check browser console for errors (F12 → Console)
2. Check backend logs: `docker-compose logs backend | grep "error\|Error\|ERROR"`
3. Verify OpenAI API key: `docker-compose exec backend echo $OPENAI_API_KEY`

---

### Test 3: Reset & Analyze Another Site

#### Steps:
1. Click **"Analyze Another Site"** button
2. File field should be cleared
3. Upload a different image
4. Run analysis again

#### Expected Results:
✓ Form resets completely
✓ Can upload new image
✓ New analysis completes
✓ Previous results are gone

#### What to Check:
- [ ] Form clears after reset
- [ ] File input works again
- [ ] New analysis independent from previous

---

### Test 4: Dashboard (Future Feature)

#### Steps:
1. Click **"Dashboard"** in top navigation

#### Expected Results:
✓ Placeholder page shows "Dashboard Coming Soon"
✓ Navigation works

---

### Test 5: Data Persistence

#### Steps:
1. Complete an analysis
2. Go to Dashboard (coming soon, but test the link)
3. Refresh the page (F5 or Cmd+R)
4. Check browser's Network tab

#### Expected Results:
✓ Database connection works
✓ API calls are logged
✓ Data persists in PostgreSQL

#### What to Check:
- [ ] Refresh doesn't lose data
- [ ] Network requests are successful (200 status)
- [ ] Database has records: `docker-compose exec db psql -U landscape_user -d landscape_saas -c "SELECT * FROM site_analyses;"`

---

### Test 6: Error Handling

#### Test Invalid File:
1. Try uploading a non-image file (PDF, text file)
2. Should get error message

**Expected:** Error message: "Only image files allowed"

#### Test Empty Upload:
1. Don't select a file
2. Click "Analyze Image"

**Expected:** Button is disabled, can't submit

#### Test API Failure (Optional):
1. Stop backend: `docker-compose down`
2. Try to upload image
3. Should show error

**Expected:** Error message: "Analysis failed. Please try again."

---

### Test 7: UI/UX Checks

#### Navigation
- [ ] Logo is clickable
- [ ] All nav links work
- [ ] Can switch between pages

#### Responsiveness
- [ ] Test on mobile (use browser DevTools: F12 → Device Toolbar)
- [ ] Buttons are readable
- [ ] Images scale properly
- [ ] No horizontal scrolling

#### Accessibility
- [ ] Tab through form (Tab key)
- [ ] Button focus is visible
- [ ] Color contrast is good (especially for colorblind users)

#### Visual Design
- [ ] Colors are consistent (emerald/green, blues, grays)
- [ ] Spacing looks balanced
- [ ] Shadows add depth appropriately
- [ ] Fonts are readable

---

### Test 8: Browser Compatibility

Test in different browsers:

- [ ] Chrome/Chromium
- [ ] Firefox
- [ ] Safari (if on Mac)
- [ ] Edge

**Check for:**
- Rendering issues
- Button functionality
- Image display
- Animations smooth

---

## Manual API Testing

If you want to test the API directly (without UI):

### Health Check
```bash
curl http://localhost:8000/health
# Expected: {"status":"ok","version":"1.0.0"}
```

### Upload & Analyze
```bash
curl -X POST http://localhost:8000/api/analyze \
  -F "file=@/path/to/image.jpg" \
  -F "location_name=Test Farm"

# Expected: JSON response with analysis data
```

### Generate Images
```bash
curl -X POST http://localhost:8000/api/analysis/1/generate-images

# Expected: JSON with image URLs
```

### List Analyses
```bash
curl http://localhost:8000/api/analyses

# Expected: Array of analyses
```

### API Documentation
Visit: `http://localhost:8000/docs`
- Interactive Swagger documentation
- Test endpoints directly
- See request/response schemas

---

## Database Testing

### Check Database Records

```bash
# Connect to PostgreSQL
docker-compose exec db psql -U landscape_user -d landscape_saas

# Inside psql prompt, run:
\dt                    # List all tables
SELECT * FROM site_analyses;  # View analyses
SELECT * FROM users;   # View users (empty for now)

# Exit
\q
```

### View Backend Logs

```bash
# See all logs
docker-compose logs

# Watch backend logs in real-time
docker-compose logs -f backend

# Watch frontend logs
docker-compose logs -f frontend

# Watch database logs
docker-compose logs -f db
```

---

## Performance Testing

### Measure Analysis Time
1. Open browser DevTools (F12)
2. Go to Network tab
3. Upload image
4. Check "POST /api/analyze" duration
5. **Target**: < 10 seconds

### Check Image Generation Time
1. Go to Network tab
2. Click "Generate AI Diagrams"
3. Check "POST /api/analysis/1/generate-images"
4. **Target**: 20-60 seconds (OpenAI DALL-E processing)

---

## Known Limitations (v1.0)

- [ ] No user authentication yet
- [ ] No payment/premium tier enforcement
- [ ] No PDF export (coming soon)
- [ ] No real-time collaboration
- [ ] Database doesn't auto-backup
- [ ] Images stored as base64 (large files)

---

## Troubleshooting

### Docker Won't Start

```bash
# Check Docker is running
docker ps

# Rebuild containers
docker-compose down
docker-compose build --no-cache
docker-compose up

# Check container status
docker-compose ps
```

### Port Already in Use

```bash
# Kill process using port 3000 (frontend)
lsof -i :3000
kill -9 <PID>

# Or change port in docker-compose.yml
# ports: "3001:3000"  # Use 3001 instead
```

### Database Connection Error

```bash
# Check database is healthy
docker-compose exec db pg_isready

# View database logs
docker-compose logs db

# Reset database
docker-compose down -v  # Removes volumes
docker-compose up       # Rebuilds fresh
```

### API Key Not Working

```bash
# Verify key is in .env
cat backend/.env | grep OPENAI

# Check if backend reads it
docker-compose exec backend python -c "import os; print(os.getenv('OPENAI_API_KEY'))"

# Restart backend
docker-compose restart backend
```

### Images Won't Generate

```bash
# Check OpenAI API status
curl https://status.openai.com/api/v2/status.json

# Check API key validity
curl https://api.openai.com/v1/models \
  -H "Authorization: Bearer sk-proj-your-key" | head -20

# View detailed error logs
docker-compose logs backend | grep -i "openai\|image\|error"
```

---

## Test Checklist

### Core Functionality
- [ ] Image upload works
- [ ] Analysis completes successfully
- [ ] All data sections render
- [ ] AI images generate (if API key valid)
- [ ] Reset works

### UI/UX
- [ ] Navigation works
- [ ] Buttons are clickable
- [ ] Responsive on mobile
- [ ] Error messages display
- [ ] Loading states appear

### Database
- [ ] Data persists after refresh
- [ ] Multiple analyses can be stored
- [ ] Images stored correctly

### Performance
- [ ] Analysis < 10 seconds
- [ ] Images < 60 seconds
- [ ] No memory leaks
- [ ] Responsive UI

### Error Handling
- [ ] Invalid files rejected
- [ ] Empty uploads handled
- [ ] API failures handled
- [ ] Network errors handled

### API
- [ ] All endpoints respond
- [ ] Data format is correct
- [ ] Status codes are appropriate
- [ ] Error responses helpful

---

## Test Data / Sample Images

You can use any landscape photo:
- Find a scenic landscape image online
- Screenshot a Google Maps location
- Use your own property photos

**Best test images:**
- At least 800x600 resolution
- Shows terrain, trees, buildings
- Clear boundaries visible
- JPG or PNG format

---

## Reporting Issues

When testing, if you find bugs:

1. **Note the steps** to reproduce
2. **Check browser console** (F12)
3. **Check backend logs** (`docker-compose logs backend`)
4. **Screenshot the issue**
5. **Report with:**
   - Browser name & version
   - Operating system
   - Steps to reproduce
   - Expected vs actual behavior
   - Console errors (if any)

---

## Next Steps After Testing

✅ If tests pass:
- Deploy to production (Vercel + Railway)
- Set up payment system (Stripe)
- Add user authentication
- Set up email notifications
- Monitor performance & costs

❌ If issues found:
- Fix bugs
- Retest
- Document changes
- Update version

Good luck testing! 🚀
