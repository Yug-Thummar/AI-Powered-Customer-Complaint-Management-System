import React, { useEffect, useState } from 'react';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchComplaints } from '../store/slices/complaintsSlice';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { AuditTrailModal } from '../components/complaint/AuditTrailModal';
import { Link } from 'react-router-dom';
import { 
  PlusCircle, 
  Search, 
  Filter, 
  ShieldCheck, 
  Eye, 
  AlertTriangle 
} from 'lucide-react';

export const ComplaintsListPage: React.FC = () => {
  const dispatch = useAppDispatch();
  const { items, status } = useAppSelector((state) => state.complaints);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('ALL');
  
  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [selectedAuditComplaint, setSelectedAuditComplaint] = useState<{ id: string; num: string } | null>(null);

  useEffect(() => {
    dispatch(fetchComplaints());
  }, [dispatch]);

  const filteredItems = items.filter((c) => {
    const matchesSearch = 
      (c.complaint_number || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.product_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.customer_name || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.batch_number || '').toLowerCase().includes(searchTerm.toLowerCase());

    const matchesSeverity = filterSeverity === 'ALL' || c.initial_severity === filterSeverity;

    return matchesSearch && matchesSeverity;
  });

  const openAudit = (id: string, num: string) => {
    setSelectedAuditComplaint({ id, num });
    setAuditModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-slate-900 tracking-tight">Complaints Register</h1>
          <p className="text-xs text-slate-500 font-medium">Pharmaceutical Quality Assurance Master Audit Trail</p>
        </div>
        <Link to="/log-complaint">
          <Button className="gap-2">
            <PlusCircle className="w-4 h-4" />
            Log New Complaint
          </Button>
        </Link>
      </div>

      {/* Filter & Search Bar */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 flex flex-col md:flex-row gap-4 justify-between items-center shadow-xs">
        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            placeholder="Search by Complaint #, Product, Batch..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-9 pr-4 py-2 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <Filter className="w-4 h-4 text-slate-400" />
          <select
            value={filterSeverity}
            onChange={(e) => setFilterSeverity(e.target.value)}
            className="text-xs bg-slate-50 border border-slate-200 rounded-lg px-3 py-2 text-slate-700 font-medium focus:outline-none"
          >
            <option value="ALL">All Severities</option>
            <option value="Critical">Critical</option>
            <option value="Major">Major</option>
            <option value="Minor">Minor</option>
            <option value="Pending Triage">Pending Triage</option>
          </select>
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-white border border-slate-200 rounded-xl shadow-xs overflow-hidden">
        {status === 'loading' ? (
          <div className="p-12 text-center text-sm text-slate-500">Loading complaints...</div>
        ) : filteredItems.length === 0 ? (
          <div className="p-12 text-center text-sm text-slate-500">No matching complaint records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead className="bg-slate-50 border-b border-slate-200 text-slate-500 font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-4 py-3.5">Complaint #</th>
                  <th className="px-4 py-3.5">Product Name & Strength</th>
                  <th className="px-4 py-3.5">Batch / Lot</th>
                  <th className="px-4 py-3.5">Customer Name</th>
                  <th className="px-4 py-3.5">Severity</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Date</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 font-medium text-slate-800">
                {filteredItems.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-50/80 transition-colors">
                    <td className="px-4 py-3.5 font-mono font-bold text-blue-600">
                      <Link to={`/complaints/${item.id}`} className="hover:underline flex items-center gap-1.5">
                        {item.complaint_number}
                        {item.is_health_hazard && (
                          <span title="Health Hazard Risk">
                            <AlertTriangle className="w-3.5 h-3.5 text-red-500 shrink-0" />
                          </span>
                        )}
                      </Link>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-slate-900">{item.product_name || 'N/A'}</p>
                      <p className="text-[10px] text-slate-400">{item.product_strength_grade}</p>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-slate-600">{item.batch_number || 'N/A'}</td>
                    <td className="px-4 py-3.5 text-slate-700">{item.customer_name || 'N/A'}</td>
                    <td className="px-4 py-3.5">
                      <Badge
                        variant={
                          item.initial_severity === 'Critical'
                            ? 'critical'
                            : item.initial_severity === 'Major'
                            ? 'warning'
                            : 'neutral'
                        }
                      >
                        {item.initial_severity || 'Pending Triage'}
                      </Badge>
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="px-2 py-0.5 rounded text-[11px] font-semibold bg-slate-100 text-slate-700 border border-slate-200">
                        {item.status}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">{item.complaint_date || item.created_at?.split('T')[0]}</td>
                    <td className="px-4 py-3.5 text-right space-x-2">
                      <Link to={`/complaints/${item.id}`}>
                        <button className="p-1.5 hover:bg-slate-100 rounded text-slate-600" title="View Details">
                          <Eye className="w-4 h-4" />
                        </button>
                      </Link>
                      <button
                        onClick={() => openAudit(item.id, item.complaint_number)}
                        className="p-1.5 hover:bg-emerald-50 text-emerald-700 rounded"
                        title="21 CFR Part 11 Audit Log"
                      >
                        <ShieldCheck className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedAuditComplaint && (
        <AuditTrailModal
          complaintId={selectedAuditComplaint.id}
          complaintNumber={selectedAuditComplaint.num}
          isOpen={auditModalOpen}
          onClose={() => setAuditModalOpen(false)}
        />
      )}

    </div>
  );
};
