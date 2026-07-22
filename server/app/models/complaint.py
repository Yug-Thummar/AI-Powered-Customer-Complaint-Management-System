import uuid
from datetime import datetime
from sqlalchemy import Column, String, Text, Boolean, ForeignKey, DateTime, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base

class Complaint(Base):
    __tablename__ = "complaints"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    complaint_number = Column(String, unique=True, index=True, nullable=False) # CMP-2026-0001
    
    # 1. Origin & Customer Details
    complaint_source = Column(String, nullable=True) # Hospital, Wholesale Distributor, Customer, Regulatory Agency
    customer_name = Column(String, nullable=True)
    
    # 2. Product & Batch Identification
    product_id = Column(String, ForeignKey("products.id"), nullable=True)
    product_name = Column(String, nullable=True)
    product_strength_grade = Column(String, nullable=True)
    batch_id = Column(String, ForeignKey("batches.id"), nullable=True)
    batch_number = Column(String, nullable=True)
    mfg_date = Column(String, nullable=True)
    exp_date = Column(String, nullable=True)
    quantity_affected = Column(String, nullable=True) # e.g. 500 Vials, 50 kg
    
    # 3. Complaint Details
    complaint_type = Column(String, nullable=True) # Quality Defect, Packaging Defect, Labeling Error, Efficacy Issue, Adverse Event
    complaint_date = Column(String, nullable=True)
    detailed_description = Column(Text, nullable=True)
    
    # 4. Initial Assessment & Priority
    initial_severity = Column(String, default="Pending Triage") # Critical, Major, Minor, Pending Triage
    priority = Column(String, default="Medium") # High, Medium, Low
    status = Column(String, default="Pending Triage") # Pending Triage, Under Investigation, CAPA Pending, Closed
    
    # AI Extracted Metadata & Analytics
    ai_extracted_data = Column(JSON, nullable=True)
    is_health_hazard = Column(Boolean, default=False)
    risk_score = Column(String, nullable=True) # High, Moderate, Low
    
    created_by = Column(String, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    # Relationships
    created_by_user = relationship("User", back_populates="complaints_created", foreign_keys=[created_by])
    product = relationship("Product", back_populates="complaints")
    batch = relationship("Batch", back_populates="complaints")
    attachments = relationship("ComplaintAttachment", back_populates="complaint", cascade="all, delete-orphan")
    capas = relationship("CAPARecord", back_populates="complaint", cascade="all, delete-orphan")

class ComplaintAttachment(Base):
    __tablename__ = "complaint_attachments"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    complaint_id = Column(String, ForeignKey("complaints.id"), nullable=False)
    file_name = Column(String, nullable=False)
    file_type = Column(String, nullable=False)
    file_size = Column(String, nullable=True)
    file_path = Column(String, nullable=False)
    extracted_text = Column(Text, nullable=True)
    uploaded_at = Column(DateTime, default=datetime.utcnow)

    complaint = relationship("Complaint", back_populates="attachments")
