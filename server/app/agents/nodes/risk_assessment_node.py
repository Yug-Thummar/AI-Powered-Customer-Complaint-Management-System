import json
from app.agents.state import ComplaintAgentState
from app.agents.prompts import RISK_SYSTEM_PROMPT
from app.services.groq_service import groq_service

def assess_risk_node(state: ComplaintAgentState) -> ComplaintAgentState:
    logs = state.get("execution_logs", []) or []
    logs.append("Executing Step 3: Risk Assessment Node...")

    desc = state.get("detailed_description", "")
    defect = state.get("defect_classification", "")
    
    prompt = f"Product: {state.get('product_name')}\nDefect: {defect}\nDescription: {desc}"
    response_text = groq_service.query(RISK_SYSTEM_PROMPT, prompt)
    
    risk_data = {}
    if response_text:
        try:
            risk_data = json.loads(response_text)
        except Exception:
            pass

    initial_severity = risk_data.get("initial_severity")
    is_health_hazard = risk_data.get("is_health_hazard")
    summary = risk_data.get("risk_assessment_summary")

    if not initial_severity:
        if "Contamination" in defect or "Particulates" in defect:
            initial_severity = "Critical"
            is_health_hazard = True
            summary = "High health risk due to potential contamination or injectable particulates."
        elif "Packaging" in defect or "Labeling" in defect:
            initial_severity = "Major"
            is_health_hazard = False
            summary = "Moderate risk affecting packaging compliance and batch traceability."
        else:
            initial_severity = "Major"
            is_health_hazard = False
            summary = "Quality investigation required to verify analytical specification alignment."

    return {
        **state,
        "initial_severity": initial_severity,
        "is_health_hazard": bool(is_health_hazard),
        "risk_assessment_summary": summary,
        "execution_logs": logs
    }
