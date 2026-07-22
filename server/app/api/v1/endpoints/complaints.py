from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from typing import List, Optional
from app.core.database import get_db
from app.schemas.complaint import ComplaintCreate, ComplaintResponse, ComplaintStatusUpdate
from app.services.complaint_service import ComplaintService

router = APIRouter()

@router.get("/", response_model=List[ComplaintResponse])
def list_complaints(
    skip: int = 0,
    limit: int = 100,
    db: Session = Depends(get_db)
):
    return ComplaintService.get_all(db, skip=skip, limit=limit)

@router.post("/", response_model=ComplaintResponse)
def create_complaint(
    payload: ComplaintCreate,
    db: Session = Depends(get_db)
):
    return ComplaintService.create_complaint(db, payload)

@router.get("/{complaint_id}", response_model=ComplaintResponse)
def get_complaint(
    complaint_id: str,
    db: Session = Depends(get_db)
):
    complaint = ComplaintService.get_by_id(db, complaint_id)
    if not complaint:
        raise HTTPException(status_code=404, detail="Complaint record not found")
    return complaint

@router.patch("/{complaint_id}/status", response_model=ComplaintResponse)
def update_complaint_status(
    complaint_id: str,
    payload: ComplaintStatusUpdate,
    db: Session = Depends(get_db)
):
    updated = ComplaintService.update_status(db, complaint_id, payload.status, payload.reason)
    if not updated:
        raise HTTPException(status_code=404, detail="Complaint not found")
    return updated
