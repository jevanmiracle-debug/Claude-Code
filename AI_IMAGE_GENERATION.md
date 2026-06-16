# AI Image Generation Feature - LandscapePro

This document explains the AI-powered image generation feature that creates professional site analysis diagrams using OpenAI's DALL-E API.

## Overview

The LandscapePro platform uses ChatGPT's DALL-E 3 model to generate professional landscape architecture diagrams based on the site analysis data. After analyzing a property, users can click "Generate AI Diagrams" to create:

1. **Comprehensive Site Analysis Diagram** - Complete overview with all analysis elements
2. **Wind Pattern Analysis** - Detailed wind flow visualization
3. **Sun Path Analysis** - Solar exposure throughout the year

## Setup

### 1. Get an OpenAI API Key

1. Go to https://platform.openai.com/account/api-keys
2. Create a new API key
3. **IMPORTANT**: Keep this key secure and never commit it to version control

### 2. Configure Environment Variables

Add your API key to the `.env` file:

```bash
OPENAI_API_KEY=sk-proj-your-actual-api-key-here
```

For development, copy from `.env.example`:
```bash
cp .env.example .env
# Then edit .env and add your real API key
```

### 3. Install Dependencies

The required Python package is already in `requirements.txt`:

```bash
pip install -r requirements.txt  # Includes openai==1.3.0
```

## How It Works

### Frontend Flow

1. User uploads a marked Google Maps image
2. System performs site analysis
3. Results display in comprehensive panels
4. User clicks **"Generate AI Diagrams"** button
5. Frontend sends request to backend: `POST /api/analysis/{id}/generate-images`
6. Backend generates 3 AI images using DALL-E
7. Images display in the UI

### Backend Process

The `image_generator.py` module handles all AI image generation:

```python
from image_generator import SiteAnalysisImageGenerator

# Initialize generator (uses OPENAI_API_KEY from env)
generator = SiteAnalysisImageGenerator()

# Generate comprehensive site analysis
result = await generator.generate_site_analysis_image(
    location_name="Smith Farm",
    analysis_data={...}  # Full analysis data
)

# Result includes:
# - image_url: Direct URL to generated image
# - image_base64: Encoded image for storage
# - prompt_used: The exact prompt sent to DALL-E
```

### Image Types Generated

#### 1. Main Site Analysis Diagram
Shows a bird's-eye view of the property with:
- Land boundaries and measurements
- Wind pattern zones (green/red arrows)
- Sun path arcs (summer/winter/equinox)
- Recommended house placement
- Views and focal points
- Neighbors and privacy zones
- Full legend and scale

#### 2. Wind Analysis Diagram
Focuses on wind patterns:
- Seasonal wind directions (4 quadrants)
- Good wind zones (green)
- Bad wind zones (red)
- Arrow thickness indicates wind speed
- Existing windbreak features
- Recommended windbreak locations

#### 3. Sun Path Analysis Diagram
Details solar exposure:
- Summer sun arc (bright yellow)
- Winter sun arc (orange)
- Equinox sun arc (gold)
- Time markers along arcs
- Shaded zones (gray)
- Plant type recommendations
- Peak UV hours highlighted

## API Endpoints

### Generate Images

```bash
POST /api/analysis/{analysis_id}/generate-images
```

**Parameters:**
- `analysis_id` (path): ID of the site analysis

**Response:**
```json
{
  "analysis_id": 1,
  "location_name": "Smith Farm",
  "images": {
    "main_analysis": {
      "success": true,
      "image_url": "https://...",
      "image_base64": "data:image/png;base64,...",
      "prompt_used": "Create a professional landscape..."
    },
    "wind_analysis": {...},
    "sun_path_analysis": {...}
  }
}
```

### Retrieve Generated Images

```bash
GET /api/analysis/{analysis_id}/images
```

Returns previously generated images for an analysis.

## Costs

OpenAI charges for DALL-E image generation:
- DALL-E 3 (1024x1024, HD quality): **$0.080 per image**
- Each site analysis generates **3 images**: $0.24 per generation
- For Premium tier with unlimited analyses, factor this into pricing

### Cost Optimization

1. **Cache Generated Images** - Store images after generation to avoid regenerating
2. **Optional Feature** - Only Premium/Enterprise tiers get AI diagrams
3. **Batch Generation** - Option to generate at night during off-peak hours
4. **Image Quality** - Could reduce to standard quality ($0.020) to cut costs 75%

## Error Handling

The system handles several error scenarios:

```python
# Missing API key
raise ValueError("OPENAI_API_KEY environment variable not set")

# API failures
except OpenAIError as e:
    logger.error(f"OpenAI API error: {e}")
    return {"success": False, "error": str(e)}

# Network timeouts
requests.get(image_url, timeout=30)
```

Frontend displays user-friendly error messages without exposing technical details.

## Customization

### Modify Image Generation Prompts

Edit the `_build_prompt()` method in `image_generator.py`:

```python
def _build_prompt(self, location_name: str, analysis_data: dict) -> str:
    # Customize the prompt structure here
    prompt = f"""
    Create a professional landscape site analysis diagram for {location_name}.
    ... your custom prompt ...
    """
    return prompt
```

### Change Model or Quality

Update the `generate_site_analysis_image()` method:

```python
response = self.client.images.generate(
    model="dall-e-3",          # Can use "dall-e-2"
    prompt=prompt,
    size="1024x1024",          # Options: 256x256, 512x512, 1024x1024, 1024x1792, 1792x1024
    quality="hd",              # Options: "standard", "hd"
    n=1                        # Number of variations
)
```

### Add More Image Types

Create new methods like `generate_planting_guide()` or `generate_3d_perspective()`:

```python
async def generate_custom_image(self, prompt: str) -> dict:
    response = self.client.images.generate(
        model="dall-e-3",
        prompt=prompt,
        size="1024x1024",
        quality="hd",
        n=1
    )
    # ... handle response ...
```

## Security Considerations

### API Key Management

1. **Never** commit `.env` files with real keys
2. Use environment variables in production
3. Rotate keys regularly
4. Use different keys for dev/staging/production
5. Monitor API usage at https://platform.openai.com/usage/overview

### Image Storage

- Images stored in PostgreSQL BLOB field
- Consider moving to S3/cloud storage for scale
- Implement image expiration/cleanup
- Add user authentication before enabling feature

### Rate Limiting

Add rate limiting to prevent abuse:

```python
from slowapi import Limiter
from slowapi.util import get_remote_address

limiter = Limiter(key_func=get_remote_address)

@app.post("/api/analysis/{id}/generate-images")
@limiter.limit("5/hour")  # 5 generations per hour
async def generate_images(...):
    ...
```

## Testing

### Mock OpenAI for Testing

```python
import unittest
from unittest.mock import patch, MagicMock

@patch('openai.OpenAI')
def test_image_generation(mock_openai):
    mock_response = MagicMock()
    mock_response.data[0].url = "https://example.com/image.png"
    mock_openai.return_value.images.generate.return_value = mock_response
    
    generator = SiteAnalysisImageGenerator()
    result = await generator.generate_site_analysis_image("Test", {})
    assert result["success"] == True
```

## Troubleshooting

### "OPENAI_API_KEY not set"

```bash
# Check .env file exists
cat .env | grep OPENAI_API_KEY

# If using Docker, check docker-compose.yml passes env vars
docker-compose logs backend | grep OPENAI
```

### "Invalid API Key"

- Verify key starts with `sk-proj-`
- Check key hasn't expired (visible in account)
- Ensure no extra spaces in .env: `KEY=value` not `KEY = value`

### "Rate limit exceeded"

- Wait before generating more images
- Check account usage at https://platform.openai.com/usage

### "Image generation timeout"

- Check internet connection
- DALL-E typically takes 10-30 seconds
- Increase timeout in `_fetch_and_encode_image()` method

## Production Deployment

### Environment Variables (No Hardcoding)

```yaml
# docker-compose.yml
backend:
  environment:
    OPENAI_API_KEY: ${OPENAI_API_KEY}  # From CI/CD secrets

# Railway Dashboard
OPENAI_API_KEY=sk-proj-...

# Vercel Dashboard
Environment Variables → Add OPENAI_API_KEY
```

### Monitor Costs

```python
# Log token usage for monitoring
logger.info(f"Image generation cost: ${0.080} for {location_name}")

# Implement billing/analytics in dashboard
```

### Database Migration

If adding image storage to existing database:

```sql
ALTER TABLE site_analyses ADD COLUMN generated_images JSON;
```

## Future Enhancements

1. **3D Perspective Views** - Generate 3D house visualization
2. **Planting Guides** - AI-generated plant recommendations with images
3. **Seasonal Previews** - Different diagrams for each season
4. **Custom Diagrams** - Let users request specific analysis types
5. **Multi-Image Comparison** - Generate multiple styles/options
6. **PDF Report Integration** - Embed AI images in PDF exports

## Support & Resources

- OpenAI API Docs: https://platform.openai.com/docs/api-reference
- DALL-E Documentation: https://platform.openai.com/docs/guides/images/usage
- Prompt Engineering Guide: https://platform.openai.com/docs/guides/prompt-engineering
- Status Page: https://status.openai.com/
