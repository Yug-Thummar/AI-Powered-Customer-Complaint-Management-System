import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useAppDispatch, useAppSelector } from '../store';
import { fetchComplaintById, updateComplaintStatus } from '../store/slices/complaintsSlice';
import { fetchCAPAsByComplaint, createCAPARecord } from '../store/slices/capaSlice';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { AuditTrailModal } from '../components/complaint/AuditTrailModal';
import { 
  ArrowLeft, 
  ShieldCheck, 
  Sparkles, 
  AlertTriangle, 
  PlusCircle 
} from 'lucide-react';

export const ComplaintDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const dispatch = useAppDispatch();
  const { selectedComplaint } = useAppSelector((state) => state.complaints);
  const { capas } = useAppSelector((state) => state.capa);

  const [auditModalOpen, setAuditModalOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'overview' | 'ai' | 'capa'>('overview');

  useEffect(() => {
    if (id) {
      dispatch(fetchComplaintById(id));
      dispatch(fetchCAPAsByComplaint(id));
    }
  }, [id, dispatch]);

  if (!selectedComplaint) {
    return <div className="p-12 text-center text-slate-500">Loading complaint details...</div>;
  }

  const handleStatusChange = (newStatus: string) => {
    if (id) {
      dispatch(updateComplaintStatus({
        id,
        status: newStatus,
        reason: `Status updated to ${newStatus} by QA Manager.`
      }));
    }
  };

  const handleGenerateCAPAFromAI = () => {
    if (!id || !selectedComplaint) return;
    const aiData = selectedComplaint.ai_extracted_data || {};
    dispatch(createCAPARecord({
      complaint_id: id,
      root_cause_category: 'Material / Equipment',
      root_cause_analysis: aiData.risk_assessment_summary || 'Potential seal breakdown during secondary packaging.',
      corrective_action: aiData.capa_suggestions?.[0] || 'Quarantine affected lot stock immediately.',
      preventive_action: aiData.capa_suggestions?.[2] || 'Update SOP-QA-042 and retrain operators.',
      target_completion_date: '2026-08-30'
    }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Top Navigation */}
      <div className="flex items-center justify-between">
        <Link to="/complaints" className="flex items-center gap-2 text-xs font-semibold text-slate-600 hover:text-slate-900">
          <ArrowLeft className="w-4 h-4" /> Back to Register
        </Link>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" onClick={() => setAuditModalOpen(true)} className="gap-1.5 text-emerald-700 border-emerald-200 bg-emerald-50">
            <ShieldCheck className="w-4 h-4" /> 21 CFR Part 11 Audit History
          </Button>
        </div>
      </div>

      {/* Detail Header Banner */}
      <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-xs flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold font-mono text-slate-900">{selectedComplaint.complaint_number}</h1>
            <Badge variant={selectedComplaint.initial_severity === 'Critical' ? 'critical' : 'warning'}>
              {selectedComplaint.initial_severity || 'Pending Triage'}
            </Badge>
            {selectedComplaint.is_health_hazard && (
              <span className="flex items-center gap-1 text-xs bg-red-100 text-red-800 px-2.5 py-0.5 rounded-full font-bold">
                <AlertTriangle className="w-3.5 h-3.5" /> Health Hazard Flag
              </span>
            )}
          </div>
          <p className="text-xs text-slate-500 font-medium mt-1">
            {selectedComplaint.product_name} • Batch: {selectedComplaint.batch_number || 'N/A'} • Customer: {selectedComplaint.customer_name}
          </p>
        </div>

        {/* Workflow Action Buttons */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500 mr-2">Status:</span>
          {['Pending Triage', 'Under Investigation', 'CAPA Pending', 'Closed'].map((s) => (
            <button
              key={s}
              onClick={() => handleStatusChange(s)}
              className={`px-3 py-1.5 rounded-md text-xs font-bold transition-all ${
                selectedComplaint.status === s
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div className="flex border-b border-slate-200 gap-6 text-xs font-bold">
        <button
          onClick={() => setActiveTab('overview')}
          className={`pb-3 transition-all ${activeTab === 'overview' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500'}`}
        >
          Case Details
        </button>
        <button
          onClick={() => setActiveTab('ai')}
          className={`pb-3 transition-all flex items-center gap-1.5 ${activeTab === 'ai' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500'}`}
        >
          <Sparkles className="w-3.5 h-3.5" /> AI QA Intelligence & Risk
        </button>
        <button
          onClick={() => setActiveTab('capa')}
          className={`pb-3 transition-all ${activeTab === 'capa' ? 'border-b-2 border-blue-600 text-blue-600' : 'text-slate-500'}`}
        >
          CAPA Investigations ({capas.length})
        </button>
      </div>

      {/* Tab 1: Case Details */}
      {activeTab === 'overview' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Product & Batch Data</h3>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div>
                <p className="text-slate-400">Product Name</p>
                <p className="font-semibold text-slate-900">{selectedComplaint.product_name}</p>
              </div>
              <div>
                <p className="text-slate-400">Strength / Grade</p>
                <p className="font-semibold text-slate-900">{selectedComplaint.product_strength_grade}</p>
              </div>
              <div>
                <p className="text-slate-400">Batch / Lot #</p>
                <p className="font-semibold font-mono text-slate-900">{selectedComplaint.batch_number}</p>
              </div>
              <div>
                <p className="text-slate-400">Mfg / Exp Dates</p>
                <p className="font-semibold text-slate-900">{selectedComplaint.mfg_date} / {selectedComplaint.exp_date}</p>
              </div>
              <div>
                <p className="text-slate-400">Quantity Affected</p>
                <p className="font-semibold text-slate-900">{selectedComplaint.quantity_affected}</p>
              </div>
              <div>
                <p className="text-slate-400">Complaint Source</p>
                <p className="font-semibold text-slate-900">{selectedComplaint.complaint_source}</p>
              </div>
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
            <h3 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Description & Narrative</h3>
            <p className="text-xs text-slate-700 leading-relaxed bg-slate-50 p-4 rounded-lg border border-slate-200">
              {selectedComplaint.detailed_description}
            </p>
          </div>
        </div>
      )}

      {/* Tab 2: AI Intelligence */}
      {activeTab === 'ai' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-blue-600" />
              <h3 className="font-bold text-slate-900 text-base">AI Defect Classification & Risk Summary</h3>
            </div>
            <Button size="sm" onClick={handleGenerateCAPAFromAI} className="gap-1.5">
              <PlusCircle className="w-4 h-4" /> Auto-Create CAPA Record
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-xs">
            <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 space-y-2">
              <p className="font-bold text-slate-800">Defect Classification</p>
              <p className="text-blue-700 font-semibold">{selectedComplaint.ai_extracted_data?.defect_classification || 'Substance Foreign Matter / Contamination'}</p>
            </div>
            <div className="bg-blue-50/50 border border-blue-100 rounded-lg p-4 space-y-2">
              <p className="font-bold text-slate-800">Risk Assessment Rationale</p>
              <p className="text-slate-700">{selectedComplaint.ai_extracted_data?.risk_assessment_summary || 'Evaluated against FDA 21 CFR 211 guidelines for patient safety.'}</p>
            </div>
          </div>
        </div>
      )}

      {/* Tab 3: CAPAs */}
      {activeTab === 'capa' && (
        <div className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <div className="flex justify-between items-center">
            <h3 className="font-bold text-slate-900 text-base">Associated CAPA Records</h3>
            <Button size="sm" onClick={handleGenerateCAPAFromAI} className="gap-1.5">
              <PlusCircle className="w-4 h-4" /> Add CAPA Action
            </Button>
          </div>

          {capas.length === 0 ? (
            <p className="text-xs text-slate-500 py-6 text-center">No CAPA record created for this complaint yet.</p>
          ) : (
            <div className="space-y-3">
              {capas.map((capa) => (
                <div key={capa.id} className="border border-slate-200 rounded-lg p-4 space-y-2 text-xs">
                  <div className="flex items-center justify-between font-bold">
                    <span className="font-mono text-blue-600">{capa.capa_number}</span>
                    <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded font-semibold border border-emerald-200">
                      {capa.status}
                    </span>
                  </div>
                  <p><span className="font-semibold text-slate-700">Root Cause:</span> {capa.root_cause_analysis}</p>
                  <p><span className="font-semibold text-slate-700">Corrective Action:</span> {capa.corrective_action}</p>
                  <p><span className="font-semibold text-slate-700">Preventive Action:</span> {capa.preventive_action}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {auditModalOpen && (
        <AuditTrailModal
          complaintId={selectedComplaint.id}
          complaintNumber={selectedComplaint.complaint_number}
          isOpen={auditModalOpen}
          onClose={() => setAuditModalOpen(false)}
        />
      )}

    </div>
  );
};
