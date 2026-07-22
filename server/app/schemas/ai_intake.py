from pydantic import BaseModel
from typing import Optional, List, Dict, Any

class ExtractTextRequest(BaseModel):
    raw_text: str

class ExtractionProgress(BaseModel):
    step: str
    percentage: int
    message: str

class ExtractedComplaintData(BaseModel):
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
    is_health_hazard: Optional[bool] = False
    defect_classification: Optional[str] = None
    risk_assessment_summary: Optional[str] = None
    capa_suggestions: Optional[List[str]] = []
    confidence_score: Optional[float] = 0.95

class AIChatRequest(BaseModel):
    message: str
    complaint_context: Optional[Dict[str, Any]] = None

class AIChatResponse(BaseModel):
    reply: str
    extracted_updates: Optional[Dict[str, Any]] = None
