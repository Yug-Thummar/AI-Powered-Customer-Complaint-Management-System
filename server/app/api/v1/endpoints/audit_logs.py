from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from sqlalchemy import desc
from typing import List
from app.core.database import get_db
from app.models.audit import AuditLog
from app.schemas.audit import AuditLogResponse

router = APIRouter()

@router.get("/", response_model=List[AuditLogResponse])
def get_all_audit_logs(skip: int = 0, limit: int = 100, db: Session = Depends(get_db)):
    return db.query(AuditLog).order_by(desc(AuditLog.timestamp)).offset(skip).limit(limit).all()

@router.get("/entity/{entity_id}", response_model=List[AuditLogResponse])
def get_audit_trail_for_entity(entity_id: str, db: Session = Depends(get_db)):
    return db.query(AuditLog).filter(AuditLog.entity_id == entity_id).order_by(desc(AuditLog.timestamp)).all()
