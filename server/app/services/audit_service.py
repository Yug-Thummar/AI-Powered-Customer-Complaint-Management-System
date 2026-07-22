import json
from sqlalchemy.orm import Session
from app.models.audit import AuditLog

class AuditService:
    @staticmethod
    def log_change(
        db: Session,
        entity_name: str,
        entity_id: str,
        action: str,
        performed_by: str = "System",
        performed_by_name: str = "QA User",
        user_ip: str = "127.0.0.1",
        previous_state: dict = None,
        new_state: dict = None,
        change_reason: str = "Routine Update"
    ) -> AuditLog:
        audit_entry = AuditLog(
            entity_name=entity_name,
            entity_id=entity_id,
            action=action,
            performed_by=performed_by,
            performed_by_name=performed_by_name,
            user_ip=user_ip,
            previous_state=previous_state,
            new_state=new_state,
            change_reason=change_reason
        )
        db.add(audit_entry)
        db.commit()
        db.refresh(audit_entry)
        return audit_entry
