export interface ExtractedComplaintData {
  complaint_source?: string;
  customer_name?: string;
  product_name?: string;
  product_strength_grade?: string;
  batch_number?: string;
  mfg_date?: string;
  exp_date?: string;
  quantity_affected?: string;
  complaint_type?: string;
  complaint_date?: string;
  detailed_description?: string;
  initial_severity?: string;
  priority?: string;
  is_health_hazard?: boolean;
  defect_classification?: string;
  risk_assessment_summary?: string;
  capa_suggestions?: string[];
  confidence_score?: number;
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
}
