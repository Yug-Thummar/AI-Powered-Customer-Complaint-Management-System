import uuid
from datetime import datetime
from sqlalchemy import Column, String, Date, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base

class Product(Base):
    __tablename__ = "products"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    product_code = Column(String, unique=True, index=True, nullable=False)
    product_name = Column(String, nullable=False)
    product_type = Column(String, nullable=False) # API | FDF
    dosage_form = Column(String, nullable=True) # Tablet, Capsule, Injectable, Ointment, Bulk Powder
    strength_grade = Column(String, nullable=True) # e.g. 500mg, 99.8% Pharma Grade
    created_at = Column(DateTime, default=datetime.utcnow)

    batches = relationship("Batch", back_populates="product", cascade="all, delete-orphan")
    complaints = relationship("Complaint", back_populates="product")

class Batch(Base):
    __tablename__ = "batches"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    product_id = Column(String, ForeignKey("products.id"), nullable=False)
    batch_number = Column(String, index=True, nullable=False)
    mfg_date = Column(String, nullable=True) # YYYY-MM-DD
    exp_date = Column(String, nullable=True) # YYYY-MM-DD
    mfg_site = Column(String, default="Plant Unit-1 (Main Facility)")
    batch_size = Column(String, nullable=True) # e.g. 500,000 Tablets / 1,000 kg API
    created_at = Column(DateTime, default=datetime.utcnow)

    product = relationship("Product", back_populates="batches")
    complaints = relationship("Complaint", back_populates="batch")
