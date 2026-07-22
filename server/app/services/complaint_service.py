from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc
from app.models.complaint import Complaint
from app.schemas.complaint import ComplaintCreate, ComplaintUpdate
from app.services.audit_service import AuditService

class ComplaintService:
    @staticmethod
    def generate_complaint_number(db: Session) -> str:
        count = db.query(Complaint).count()
        return f"CMP-2026-{(count + 1):04d}"

    @classmethod
    def create_complaint(cls, db: Session, obj_in: ComplaintCreate, user_id: Optional[str] = None) -> Complaint:
        complaint_num = cls.generate_complaint_number(db)
        data = obj_in.model_dump()
        data["complaint_number"] = complaint_num
        data["created_by"] = user_id
        
        db_obj = Complaint(**data)
        db.add(db_obj)
        db.commit()
        db.refresh(db_obj)

        # Audit Trail
        AuditService.log_change(
            db=db,
            entity_name="COMPLAINT",
            entity_id=db_obj.id,
            action="CREATE",
            performed_by=user_id or "System Intake",
            new_state={"complaint_number": complaint_num, "status": db_obj.status},
            change_reason="Customer Complaint Logging"
        )
        return db_obj

    @staticmethod
    def get_all(db: Session, skip: int = 0, limit: int = 100) -> List[Complaint]:
        return db.query(Complaint).order_by(desc(Complaint.created_at)).offset(skip).limit(limit).all()

    @staticmethod
    def get_by_id(db: Session, complaint_id: str) -> Optional[Complaint]:
        return db.query(Complaint).filter(Complaint.id == complaint_id).first()

    @staticmethod
    def update_status(db: Session, complaint_id: str, new_status: str, reason: str, user_id: str = None) -> Optional[Complaint]:
        complaint = db.query(Complaint).filter(Complaint.id == complaint_id).first()
        if not complaint:
            return None
        
        old_status = complaint.status
        complaint.status = new_status
        db.commit()
        db.refresh(complaint)

        AuditService.log_change(
            db=db,
            entity_name="COMPLAINT",
            entity_id=complaint.id,
            action="STATUS_CHANGE",
            performed_by=user_id or "QA Lead",
            previous_state={"status": old_status},
            new_state={"status": new_status},
            change_reason=reason
        )
        return complaint
