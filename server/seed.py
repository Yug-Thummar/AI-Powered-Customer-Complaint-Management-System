import sys
import os
sys.path.append(os.path.dirname(os.path.abspath(__file__)))

from app.core.database import SessionLocal, engine, Base
from app.models.user import User
from app.models.product_batch import Product, Batch
from app.models.complaint import Complaint
from app.models.capa import CAPARecord
from app.models.audit import AuditLog
from app.core.security import get_password_hash

def seed_db():
    Base.metadata.create_all(bind=engine)
    db = SessionLocal()

    # Check if already seeded
    if db.query(Product).count() > 0:
        print("Database already contains data. Skipping seed.")
        db.close()
        return

    print("Seeding Pharmaceutical QMS database...")

    # 1. Users
    qa_user = User(
        email="qa@pharma.com",
        hashed_password=get_password_hash("admin123"),
        full_name="Dr. Sarah Jenkins",
        role="QA Director",
        department="Quality Assurance & Regulatory"
    )
    db.add(qa_user)

    # 2. Products (API and Finished Dosage Form - FDF)
    p1 = Product(
        product_code="PRD-API-001",
        product_name="Amoxicillin Trihydrate Compacted API",
        product_type="API",
        dosage_form="Bulk Powder",
        strength_grade="99.2% USP Grade"
    )
    p2 = Product(
        product_code="PRD-FDF-002",
        product_name="Metformin Hydrochloride Prolonged Release",
        product_type="FDF",
        dosage_form="Tablet",
        strength_grade="1000 mg"
    )
    p3 = Product(
        product_code="PRD-FDF-003",
        product_name="Enoxaparin Sodium Solution for Injection",
        product_type="FDF",
        dosage_form="Injectable Pre-filled Syringe",
        strength_grade="40 mg / 0.4 mL"
    )
    db.add_all([p1, p2, p3])
    db.commit()

    # 3. Batches
    b1 = Batch(
        product_id=p1.id,
        batch_number="LOT-2026-X88",
        mfg_date="2026-01-15",
        exp_date="2028-01-14",
        mfg_site="API Unit 3 (Specialty Chemicals)",
        batch_size="2,500 kg"
    )
    b2 = Batch(
        product_id=p2.id,
        batch_number="BTH-FDF-4029",
        mfg_date="2026-03-01",
        exp_date="2029-02-28",
        mfg_site="Solid Dosage Plant 1",
        batch_size="1,000,000 Tablets"
    )
    db.add_all([b1, b2])
    db.commit()

    # 4. Sample Complaint
    c1 = Complaint(
        complaint_number="CMP-2026-0001",
        complaint_source="Distributor",
        customer_name="Apotheca Wholesale Inc.",
        product_id=p1.id,
        product_name=p1.product_name,
        product_strength_grade=p1.strength_grade,
        batch_id=b1.id,
        batch_number=b1.batch_number,
        mfg_date=b1.mfg_date,
        exp_date=b1.exp_date,
        quantity_affected="25 kg Fiber Drum",
        complaint_type="Quality Defect",
        complaint_date="2026-07-18",
        detailed_description="Customer reported yellow specks and minor compaction caking in drum #3 upon opening seal in cleanroom.",
        initial_severity="Major",
        priority="High",
        status="Under Investigation",
        is_health_hazard=False,
        risk_score="Moderate",
        ai_extracted_data={
            "defect_classification": "Substance Foreign Matter / Contamination",
            "confidence": 0.98
        }
    )
    db.add(c1)
    db.commit()

    # 5. Audit Log Entry
    audit = AuditLog(
        entity_name="COMPLAINT",
        entity_id=c1.id,
        action="CREATE",
        performed_by=qa_user.id,
        performed_by_name=qa_user.full_name,
        user_ip="192.168.1.45",
        new_state={"complaint_number": c1.complaint_number, "status": c1.status},
        change_reason="Initial complaint logging upon distributor notification."
    )
    db.add(audit)
    db.commit()

    db.close()
    print("Database seeding completed successfully!")

if __name__ == "__main__":
    seed_db()
