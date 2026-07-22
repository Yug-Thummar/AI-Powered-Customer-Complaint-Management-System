import uuid
from datetime import datetime
from sqlalchemy import Column, String, Text, ForeignKey, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base

class CAPARecord(Base):
    __tablename__ = "capa_records"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    complaint_id = Column(String, ForeignKey("complaints.id"), nullable=False)
    capa_number = Column(String, unique=True, index=True, nullable=False) # CAPA-2026-0001
    
    root_cause_category = Column(String, nullable=True) # Man, Machine, Material, Method, Environment
    root_cause_analysis = Column(Text, nullable=True)
    corrective_action = Column(Text, nullable=True)
    preventive_action = Column(Text, nullable=True)
    
    target_completion_date = Column(String, nullable=True)
    status = Column(String, default="Open") # Open, In Progress, Verified, Closed
    assigned_to = Column(String, ForeignKey("users.id"), nullable=True)
    created_at = Column(DateTime, default=datetime.utcnow)
    updated_at = Column(DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    complaint = relationship("Complaint", back_populates="capas")
    assigned_user = relationship("User", back_populates="capas_assigned")
