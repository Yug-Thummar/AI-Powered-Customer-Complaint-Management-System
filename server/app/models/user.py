import uuid
from datetime import datetime
from sqlalchemy import Column, String, Boolean, DateTime
from sqlalchemy.orm import relationship
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(String, primary_key=True, default=lambda: str(uuid.uuid4()))
    email = Column(String, unique=True, index=True, nullable=False)
    hashed_password = Column(String, nullable=False)
    full_name = Column(String, nullable=False)
    role = Column(String, default="QA Manager") # QA Manager, QC Analyst, Regulatory Officer, System Admin
    department = Column(String, default="Quality Assurance")
    is_active = Column(Boolean, default=True)
    created_at = Column(DateTime, default=datetime.utcnow)

    complaints_created = relationship("Complaint", back_populates="created_by_user", foreign_keys="Complaint.created_by")
    capas_assigned = relationship("CAPARecord", back_populates="assigned_user")
