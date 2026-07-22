export interface AuditLog {
  id: string;
  entity_name: string;
  entity_id: string;
  action: string;
  performed_by?: string;
  performed_by_name?: string;
  user_ip?: string;
  previous_state?: any;
  new_state?: any;
  change_reason?: string;
  timestamp: string;
}
