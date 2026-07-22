import React from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Link } from 'react-router-dom';
import { 
  FileText, 
  AlertTriangle, 
  Sparkles, 
  TrendingUp, 
  ShieldCheck, 
  PlusCircle 
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      {/* Banner */}
      <div className="bg-gradient-to-r from-slate-900 via-blue-950 to-slate-900 rounded-2xl p-6 text-white flex flex-col md:flex-row items-start md:items-center justify-between gap-6 shadow-md">
        <div className="space-y-2">
          <div className="flex items-center gap-2">
            <span className="bg-blue-500/20 text-blue-300 border border-blue-400/30 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
              21 CFR Part 11 Active
            </span>
            <span className="text-slate-400 text-xs">• EU GMP Annex 11 Compliant</span>
          </div>
          <h1 className="text-2xl font-extrabold tracking-tight">API & Finished Dosage Form Complaint QMS</h1>
          <p className="text-xs text-slate-300 max-w-2xl">
            Automated intake, Groq gemma2-9b-it multi-node defect triage, severity risk matrix, and immutable audit logs.
          </p>
        </div>
        <Link to="/log-complaint">
          <Button variant="primary" className="bg-blue-600 hover:bg-blue-500 text-white font-bold gap-2 px-5 py-2.5 shadow-lg">
            <PlusCircle className="w-4 h-4" /> Log Complaint
          </Button>
        </Link>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 border-l-4 border-l-blue-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Total Complaints YTD</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">28</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-3 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5" /> -12% vs previous quarter
          </p>
        </Card>

        <Card className="p-5 border-l-4 border-l-red-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Health Hazard Criticals</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">2</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center font-bold">
              <AlertTriangle className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-red-600 font-semibold mt-3">Immediate QA Escalation</p>
        </Card>

        <Card className="p-5 border-l-4 border-l-amber-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Open CAPAs</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">4</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-amber-50 text-amber-600 flex items-center justify-center font-bold">
              <FileText className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-slate-500 mt-3">2 pending verification</p>
        </Card>

        <Card className="p-5 border-l-4 border-l-emerald-600">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">AI Intake Automation</p>
              <p className="text-2xl font-bold text-slate-900 mt-1">94.2%</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center font-bold">
              <Sparkles className="w-5 h-5" />
            </div>
          </div>
          <p className="text-[11px] text-emerald-600 font-semibold mt-3">Avg. extraction speed: 1.4s</p>
        </Card>
      </div>

      {/* Pareto Breakdown & Compliance Status */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <Card className="lg:col-span-2 p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="font-bold text-slate-900 text-sm">Complaint Defect Pareto Distribution</h3>
            <span className="text-xs text-slate-400 font-medium">Q3 2026 Batch Summary</span>
          </div>

          <div className="space-y-3 text-xs">
            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Packaging Integrity & Blister Seal Breakage</span>
                <span className="text-slate-900">42% (12 cases)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-blue-600 h-2 rounded-full" style={{ width: '42%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Substance Foreign Matter / Contamination</span>
                <span className="text-slate-900">28% (8 cases)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-red-500 h-2 rounded-full" style={{ width: '28%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Labeling & Barcode Traceability Errors</span>
                <span className="text-slate-900">18% (5 cases)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-500 h-2 rounded-full" style={{ width: '18%' }} />
              </div>
            </div>

            <div>
              <div className="flex justify-between font-semibold mb-1">
                <span className="text-slate-700">Out-of-Specification (OOS) Dissolution/Potency</span>
                <span className="text-slate-900">12% (3 cases)</span>
              </div>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                <div className="bg-slate-600 h-2 rounded-full" style={{ width: '12%' }} />
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6 space-y-4 bg-slate-900 text-white">
          <div className="flex items-center gap-2 text-emerald-400">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="font-bold text-sm">Regulatory Compliance Checklist</h3>
          </div>

          <ul className="space-y-3 text-xs text-slate-300">
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>FDA 21 CFR Part 211.198 (Complaint File)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>FDA 21 CFR Part 11 (Electronic Signatures)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>EU GMP Annex 11 (Computerised Systems)</span>
            </li>
            <li className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-emerald-400" />
              <span>ICH Q9 Quality Risk Management Integration</span>
            </li>
          </ul>

          <div className="pt-4 border-t border-slate-800 text-[11px] text-slate-400">
            All database mutations emit immutable audit ledger records.
          </div>
        </Card>

      </div>

    </div>
  );
};
