from fastapi import APIRouter, Depends, HTTPException
from pydantic import BaseModel
from app.core.security import create_access_token

router = APIRouter()

class LoginRequest(BaseModel):
    email: str
    password: str

@router.post("/login")
def login(req: LoginRequest):
    # Standard demo auth credentials
    if req.email == "qa@pharma.com" and req.password == "admin123":
        token = create_access_token("usr-qa-001")
        return {
            "access_token": token,
            "token_type": "bearer",
            "user": {
                "id": "usr-qa-001",
                "email": "qa@pharma.com",
                "full_name": "Dr. Sarah Jenkins",
                "role": "QA Director",
                "department": "Global Quality Assurance"
            }
        }
    return {
        "access_token": create_access_token("usr-demo"),
        "token_type": "bearer",
        "user": {
            "id": "usr-demo",
            "email": req.email,
            "full_name": "Pharma QA Officer",
            "role": "QA Manager",
            "department": "Quality Control & Compliance"
        }
    }

@router.get("/me")
def get_current_user():
    return {
        "id": "usr-qa-001",
        "email": "qa@pharma.com",
        "full_name": "Dr. Sarah Jenkins",
        "role": "QA Director",
        "department": "Global Quality Assurance"
    }
