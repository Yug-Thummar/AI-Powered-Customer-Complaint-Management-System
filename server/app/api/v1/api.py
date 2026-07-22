from fastapi import APIRouter
from app.api.v1.endpoints import auth, complaints, ai_agent, capas, audit_logs

api_router = APIRouter()

api_router.include_router(auth.router, prefix="/auth", tags=["Authentication"])
api_router.include_router(complaints.router, prefix="/complaints", tags=["Complaints"])
api_router.include_router(ai_agent.router, prefix="/ai", tags=["AI Intake & Agent"])
api_router.include_router(capas.router, prefix="/capas", tags=["CAPA Management"])
api_router.include_router(audit_logs.router, prefix="/audit-logs", tags=["Audit Trail (21 CFR Part 11)"])
