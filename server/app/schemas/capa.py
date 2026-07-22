from pydantic import BaseModel
from typing import Optional
from datetime import datetime

class CAPABase(BaseModel):
    root_cause_category: Optional[str] = None
    root_cause_analysis: Optional[str] = None
    corrective_action: Optional[str] = None
    preventive_action: Optional[str] = None
    target_completion_date: Optional[str] = None
    status: Optional[str] = "Open"
    assigned_to: Optional[str] = None

class CAPACreate(CAPABase):
    complaint_id: str

class CAPAResponse(CAPABase):
    id: str
    capa_number: str
    complaint_id: str
    created_at: datetime
    updated_at: datetime

    class Config:
        from_attributes = True
