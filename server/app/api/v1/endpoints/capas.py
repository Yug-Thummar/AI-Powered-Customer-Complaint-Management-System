from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from typing import List
from app.core.database import get_db
from app.models.capa import CAPARecord
from app.schemas.capa import CAPACreate, CAPAResponse
from app.services.audit_service import AuditService

router = APIRouter()

@router.get("/complaint/{complaint_id}", response_model=List[CAPAResponse])
def get_capas_for_complaint(complaint_id: str, db: Session = Depends(get_db)):
    return db.query(CAPARecord).filter(CAPARecord.complaint_id == complaint_id).all()

@router.post("/", response_model=CAPAResponse)
def create_capa(payload: CAPACreate, db: Session = Depends(get_db)):
    count = db.query(CAPARecord).count()
    capa_num = f"CAPA-2026-{(count + 1):04d}"
    
    data = payload.model_dump()
    data["capa_number"] = capa_num
    
    capa_obj = CAPARecord(**data)
    db.add(capa_obj)
    db.commit()
    db.refresh(capa_obj)

    AuditService.log_change(
        db=db,
        entity_name="CAPA",
        entity_id=capa_obj.id,
        action="CREATE",
        new_state={"capa_number": capa_num, "status": "Open"},
        change_reason="Initiated CAPA from AI Complaint Investigation"
    )
    return capa_obj
