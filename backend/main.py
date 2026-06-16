from fastapi import FastAPI, File, UploadFile, HTTPException, Depends
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
import os
from dotenv import load_dotenv
from database import engine, SessionLocal
from models import Base, User, SiteAnalysis
from schemas import AnalysisRequest, AnalysisResponse
from analysis_engine import AnalysisEngine
import logging

load_dotenv()

app = FastAPI(title="Landscape SaaS API", version="1.0.0")

Base.metadata.create_all(bind=engine)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

logger = logging.getLogger(__name__)

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.get("/health")
async def health_check():
    return {"status": "ok", "version": "1.0.0"}

@app.post("/api/analyze")
async def create_site_analysis(
    file: UploadFile = File(...),
    location_name: str = None,
    db = Depends(get_db)
):
    """
    Upload a marked Google Maps image and get a site analysis.
    The image should have marks/annotations for the desired land area.
    """
    try:
        if not file.filename.lower().endswith(('.png', '.jpg', '.jpeg', '.gif')):
            raise HTTPException(status_code=400, detail="Only image files allowed")

        contents = await file.read()

        analysis_engine = AnalysisEngine()
        analysis_data = await analysis_engine.analyze_image(contents, location_name)

        site_analysis = SiteAnalysis(
            location_name=location_name or "Unnamed Location",
            image_data=contents,
            analysis_data=analysis_data,
            wind_zones=analysis_data.get('wind_zones'),
            sun_path=analysis_data.get('sun_path'),
            boundaries=analysis_data.get('boundaries'),
            views=analysis_data.get('views')
        )

        db.add(site_analysis)
        db.commit()
        db.refresh(site_analysis)

        return {
            "id": site_analysis.id,
            "location_name": site_analysis.location_name,
            "analysis": analysis_data,
            "created_at": site_analysis.created_at
        }
    except Exception as e:
        logger.error(f"Analysis error: {str(e)}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/api/analysis/{analysis_id}")
async def get_analysis(analysis_id: int, db = Depends(get_db)):
    """Retrieve a previously created site analysis."""
    analysis = db.query(SiteAnalysis).filter(SiteAnalysis.id == analysis_id).first()
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")

    return {
        "id": analysis.id,
        "location_name": analysis.location_name,
        "analysis": analysis.analysis_data,
        "created_at": analysis.created_at
    }

@app.get("/api/analyses")
async def list_analyses(db = Depends(get_db)):
    """List all site analyses (paginated for free tier)."""
    analyses = db.query(SiteAnalysis).order_by(SiteAnalysis.created_at.desc()).limit(10).all()
    return [
        {
            "id": a.id,
            "location_name": a.location_name,
            "created_at": a.created_at
        }
        for a in analyses
    ]

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
