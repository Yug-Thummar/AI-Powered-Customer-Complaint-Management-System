export interface Complaint {
  id: string;
  complaint_number: string;
  complaint_source?: string;
  customer_name?: string;
  product_id?: string;
  product_name?: string;
  product_strength_grade?: string;
  batch_id?: string;
  batch_number?: string;
  mfg_date?: string;
  exp_date?: string;
  quantity_affected?: string;
  complaint_type?: string;
  complaint_date?: string;
  detailed_description?: string;
  initial_severity?: 'Critical' | 'Major' | 'Minor' | 'Pending Triage';
  priority?: 'High' | 'Medium' | 'Low';
  status: 'Pending Triage' | 'Under Investigation' | 'CAPA Pending' | 'Closed';
  ai_extracted_data?: Record<string, any>;
  is_health_hazard?: boolean;
  risk_score?: string;
  created_at: string;
  updated_at: string;
}

export interface ComplaintFormData {
  complaint_source: string;
  customer_name: string;
  product_name: string;
  product_strength_grade: string;
  batch_number: string;
  mfg_date: string;
  exp_date: string;
  quantity_affected: string;
  complaint_type: string;
  complaint_date: string;
  detailed_description: string;
  initial_severity: string;
  priority: string;
}
