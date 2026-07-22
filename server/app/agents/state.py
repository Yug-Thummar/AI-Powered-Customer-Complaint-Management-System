from typing import TypedDict, Optional, List, Dict, Any

class ComplaintAgentState(TypedDict):
    raw_text: str
    complaint_source: Optional[str]
    customer_name: Optional[str]
    product_name: Optional[str]
    product_strength_grade: Optional[str]
    batch_number: Optional[str]
    mfg_date: Optional[str]
    exp_date: Optional[str]
    quantity_affected: Optional[str]
    complaint_type: Optional[str]
    complaint_date: Optional[str]
    detailed_description: Optional[str]
    initial_severity: Optional[str]
    priority: Optional[str]
    is_health_hazard: Optional[bool]
    defect_classification: Optional[str]
    risk_assessment_summary: Optional[str]
    capa_suggestions: Optional[List[str]]
    confidence_score: Optional[float]
    execution_logs: Optional[List[str]]
