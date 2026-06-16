from sqlalchemy import Column, Integer, String, DateTime, JSON, LargeBinary, Boolean
from sqlalchemy.ext.declarative import declarative_base
from datetime import datetime

Base = declarative_base()

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True)
    name = Column(String)
    is_premium = Column(Boolean, default=False)
    created_at = Column(DateTime, default=datetime.utcnow)

class SiteAnalysis(Base):
    __tablename__ = "site_analyses"

    id = Column(Integer, primary_key=True, index=True)
    location_name = Column(String)
    image_data = Column(LargeBinary)
    analysis_data = Column(JSON)
    wind_zones = Column(JSON)
    sun_path = Column(JSON)
    boundaries = Column(JSON)
    views = Column(JSON)
    house_mass = Column(JSON, nullable=True)
    neighbors = Column(JSON, nullable=True)
    generated_images = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
