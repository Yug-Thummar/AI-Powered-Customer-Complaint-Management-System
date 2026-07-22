from pydantic import BaseModel
from typing import Optional, Any
from datetime import datetime

class AuditLogResponse(BaseModel):
    id: str
    entity_name: str
    entity_id: str
    action: str
    performed_by: Optional[str] = None
    performed_by_name: Optional[str] = None
    user_ip: Optional[str] = None
    previous_state: Optional[Any] = None
    new_state: Optional[Any] = None
    change_reason: Optional[str] = None
    timestamp: datetime

    class Config:
        from_attributes = True
