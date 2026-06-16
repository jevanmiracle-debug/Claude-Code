from pydantic import BaseModel
from typing import Optional, Dict, Any, List
from datetime import datetime

class AnalysisRequest(BaseModel):
    location_name: Optional[str] = None
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class AnalysisResponse(BaseModel):
    id: int
    location_name: str
    analysis: Dict[str, Any]
    created_at: datetime

    class Config:
        from_attributes = True

class WindAnalysis(BaseModel):
    direction: str
    intensity: str
    coverage: str
    impact: str

class SunPathData(BaseModel):
    sunrise_time: str
    sunset_time: str
    path: List[Dict[str, float]]

class BoundaryData(BaseModel):
    perimeter_estimate: str
    area_estimate: str
    shape: str

class ViewsAnalysis(BaseModel):
    house_views: Dict[str, Any]
    garden_views: Dict[str, Any]
    neighbor_views: List[Dict[str, Any]]
