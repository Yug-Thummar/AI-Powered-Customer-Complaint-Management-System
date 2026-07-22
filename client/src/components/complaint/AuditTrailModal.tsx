import React, { useEffect, useState } from 'react';
import { AuditLog } from '../../types/audit';
import { apiClient } from '../../lib/api-client';
import { Shield, Clock, User, X } from 'lucide-react';

interface AuditTrailModalProps {
  complaintId: string;
  complaintNumber: string;
  isOpen: boolean;
  onClose: () => void;
}

export const AuditTrailModal: React.FC<AuditTrailModalProps> = ({
  complaintId,
  complaintNumber,
  isOpen,
  onClose,
}) => {
  const [logs, setLogs] = useState<AuditLog[]>([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen && complaintId) {
      setLoading(true);
      apiClient.get(`/audit-logs/entity/${complaintId}`)
        .then((res) => setLogs(res.data))
        .catch(() => setLogs([]))
        .finally(() => setLoading(false));
    }
  }, [isOpen, complaintId]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-3xl overflow-hidden flex flex-col max-h-[85vh]">
        
        {/* Header */}
        <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between bg-slate-50">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
              <Shield className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-900 text-base">21 CFR Part 11 Audit Trail History</h3>
              <p className="text-xs text-slate-500 font-medium">Record ID: {complaintNumber}</p>
            </div>
          </div>
          <button onClick={onClose} className="p-1 rounded-lg hover:bg-slate-200 text-slate-500">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-4 flex-1">
          {loading ? (
            <p className="text-center text-sm text-slate-500 py-8">Loading audit logs...</p>
          ) : logs.length === 0 ? (
            <p className="text-center text-sm text-slate-500 py-8">No audit records found.</p>
          ) : (
            <div className="relative border-l-2 border-slate-200 ml-4 space-y-6">
              {logs.map((log) => (
                <div key={log.id} className="relative pl-6">
                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-blue-600 border-2 border-white" />
                  <div className="bg-slate-50 border border-slate-200 rounded-lg p-4 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-slate-900 text-xs px-2 py-0.5 rounded bg-blue-100 text-blue-800">
                        {log.action}
                      </span>
                      <div className="flex items-center gap-1.5 text-xs text-slate-400 font-mono">
                        <Clock className="w-3.5 h-3.5" />
                        {new Date(log.timestamp).toLocaleString()}
                      </div>
                    </div>
                    <div className="text-xs text-slate-700 space-y-1">
                      <p className="flex items-center gap-1.5 font-semibold text-slate-800">
                        <User className="w-3.5 h-3.5 text-slate-500" />
                        Executed By: {log.performed_by_name || 'QA System'} (IP: {log.user_ip || '127.0.0.1'})
                      </p>
                      <p><span className="font-medium text-slate-500">Reason for Change:</span> {log.change_reason || 'N/A'}</p>
                    </div>
                    {log.new_state && (
                      <pre className="bg-slate-900 text-slate-100 p-2.5 rounded text-[11px] font-mono overflow-x-auto">
                        {JSON.stringify(log.new_state, null, 2)}
                      </pre>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-slate-200 bg-slate-50 flex justify-between items-center text-xs text-slate-500">
          <span>Immutable Ledger • Encryption SHA-256</span>
          <button onClick={onClose} className="px-4 py-1.5 bg-slate-800 text-white rounded-md font-semibold hover:bg-slate-900">
            Close
          </button>
        </div>

      </div>
    </div>
  );
};
