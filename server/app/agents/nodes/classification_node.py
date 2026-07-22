import json
from app.agents.state import ComplaintAgentState
from app.agents.prompts import CLASSIFICATION_SYSTEM_PROMPT
from app.services.groq_service import groq_service

def classify_defect_node(state: ComplaintAgentState) -> ComplaintAgentState:
    logs = state.get("execution_logs", []) or []
    logs.append("Executing Step 2: Defect Classification Node...")

    desc = state.get("detailed_description", "")
    response_text = groq_service.query(CLASSIFICATION_SYSTEM_PROMPT, f"Complaint Description:\n{desc}")
    
    classification_data = {}
    if response_text:
        try:
            classification_data = json.loads(response_text)
        except Exception:
            pass

    defect_class = classification_data.get("defect_classification")
    priority = classification_data.get("priority")

    # Fallback heuristics if Groq returns empty or fallback needed
    if not defect_class:
        desc_lower = desc.lower()
        if "seal" in desc_lower or "packaging" in desc_lower or "box" in desc_lower:
            defect_class = "Packaging Integrity Failure / Blister Seal Breakage"
            priority = "Medium"
        elif "particle" in desc_lower or "foreign" in desc_lower or "contamination" in desc_lower or "discolor" in desc_lower:
            defect_class = "Substance Foreign Matter / Contamination"
            priority = "High"
        elif "label" in desc_lower or "barcode" in desc_lower:
            defect_class = "Labeling / Artwork / Barcode Error"
            priority = "Medium"
        else:
            defect_class = "Out-of-Specification (OOS) Potency / Dissolution"
            priority = "High"

    return {
        **state,
        "defect_classification": defect_class,
        "priority": priority or "High",
        "execution_logs": logs
    }
