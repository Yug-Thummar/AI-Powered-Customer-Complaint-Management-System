from typing import List, Optional
from sqlalchemy.orm import Session
from sqlalchemy import desc, func
from app.models.complaint import Complaint

class ComplaintRepository:
    def __init__(self, db: Session):
        self.db = db

    def get_all(self, skip: int = 0, limit: int = 100) -> List[Complaint]:
        return self.db.query(Complaint).order_by(desc(Complaint.created_at)).offset(skip).limit(limit).all()

    def get_by_id(self, complaint_id: str) -> Optional[Complaint]:
        return self.db.query(Complaint).filter(Complaint.id == complaint_id).first()

    def get_by_batch_number(self, batch_number: str) -> List[Complaint]:
        return self.db.query(Complaint).filter(Complaint.batch_number == batch_number).all()

    def create(self, complaint_data: dict) -> Complaint:
        db_obj = Complaint(**complaint_data)
        self.db.add(db_obj)
        self.db.commit()
        self.db.refresh(db_obj)
        return db_obj

    def get_statistics(self):
        total = self.db.query(Complaint).count()
        critical = self.db.query(Complaint).filter(Complaint.initial_severity == "Critical").count()
        pending = self.db.query(Complaint).filter(Complaint.status == "Pending Triage").count()
        under_investigation = self.db.query(Complaint).filter(Complaint.status == "Under Investigation").count()
        closed = self.db.query(Complaint).filter(Complaint.status == "Closed").count()
        
        return {
            "total": total,
            "critical": critical,
            "pending": pending,
            "under_investigation": under_investigation,
            "closed": closed
        }
