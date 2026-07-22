from pydantic import BaseModel
from typing import Optional, List, Any
from datetime import datetime

class ComplaintBase(BaseModel):
    complaint_source: Optional[str] = None
    customer_name: Optional[str] = None
    product_name: Optional[str] = None
    product_strength_grade: Optional[str] = None
    batch_number: Optional[str] = None
    mfg_date: Optional[str] = None
    exp_date: Optional[str] = None
    quantity_affected: Optional[str] = None
    complaint_type: Optional[str] = None
    complaint_date: Optional[str] = None
    detailed_description: Optional[str] = None
    initial_severity: Optional[str] = "Pending Triage"
    priority: Optional[str] = "Medium"
    status: Optional[str] = "Pending Triage"
    is_health_hazard: Optional[bool] = False

class ComplaintCreate(ComplaintBase):
    product_id: Optional[str] = None
    batch_id: Optional[str] = None
    ai_extracted_data: Optional[dict] = None

class ComplaintUpdate(ComplaintBase):
    change_reason: Optional[str] = "Routine Record Update"

class ComplaintStatusUpdate(BaseModel):
    status: str
    reason: str

class ComplaintResponse(ComplaintBase):
    id: str
    complaint_number: str
    product_id: Optional[str] = None
    batch_id: Optional[str] = None
    ai_extracted_data: Optional[dict] = None
    risk_score: Optional[str] = None
    created_by: Optional[str] = None
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
