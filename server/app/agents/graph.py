from langgraph.graph import StateGraph, END
from app.agents.state import ComplaintAgentState
from app.agents.nodes.extraction_node import extract_complaint_info_node
from app.agents.nodes.classification_node import classify_defect_node
from app.agents.nodes.risk_assessment_node import assess_risk_node
from app.agents.nodes.capa_suggester_node import suggest_capa_node

def create_complaint_agent_graph():
    builder = StateGraph(ComplaintAgentState)

    # Add Nodes
    builder.add_node("extract_info", extract_complaint_info_node)
    builder.add_node("classify_defect", classify_defect_node)
    builder.add_node("assess_risk", assess_risk_node)
    builder.add_node("suggest_capa", suggest_capa_node)

    # Set Flow Order
    builder.set_entry_point("extract_info")
    builder.add_edge("extract_info", "classify_defect")
    builder.add_edge("classify_defect", "assess_risk")
    builder.add_edge("assess_risk", "suggest_capa")
    builder.add_edge("suggest_capa", END)

    return builder.compile()

complaint_agent_workflow = create_complaint_agent_graph()
