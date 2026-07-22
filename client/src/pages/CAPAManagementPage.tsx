import React from 'react';
import { Card } from '../components/ui/Card';
import { Badge } from '../components/ui/Badge';
import { CheckSquare, Clock, CheckCircle2 } from 'lucide-react';

export const CAPAManagementPage: React.FC = () => {
  const sampleCAPAs = [
    {
      id: 'capa-1',
      number: 'CAPA-2026-0001',
      complaint: 'CMP-2026-0001',
      product: 'Amoxicillin Trihydrate API',
      category: 'Material / Equipment',
      rootCause: 'Minor seal degradation in cleanroom compaction line drum packaging machine.',
      corrective: 'Quarantine drum #3 stock and replace silicon ring gaskets on line 2.',
      preventive: 'Implement weekly gasket pressure test SOP and operator retraining.',
      targetDate: '2026-08-15',
      status: 'In Progress'
    },
    {
      id: 'capa-2',
      number: 'CAPA-2026-0002',
      complaint: 'CMP-2026-0002',
      product: 'Enoxaparin Sodium Injection',
      category: 'Packaging Integrity',
      rootCause: 'Ultrasonic syringe blister sealing temperature fluctuation during batch run.',
      corrective: 'Recalibrate thermal sensor probes and perform 100% leak decay verification.',
      preventive: 'Install automated digital temperature interlock shutoff valve on blister cartoner.',
      targetDate: '2026-08-30',
      status: 'Open'
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div>
        <h1 className="text-2xl font-bold text-slate-900">CAPA Management Module</h1>
        <p className="text-xs text-slate-500 font-medium">Corrective and Preventive Action Tracking (21 CFR Part 211.192)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-l-4 border-l-blue-600 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">Active CAPAs</p>
            <p className="text-xl font-bold text-slate-900">2</p>
          </div>
          <CheckSquare className="w-6 h-6 text-blue-600" />
        </Card>
        <Card className="p-4 border-l-4 border-l-amber-500 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">Pending Verification</p>
            <p className="text-xl font-bold text-slate-900">1</p>
          </div>
          <Clock className="w-6 h-6 text-amber-500" />
        </Card>
        <Card className="p-4 border-l-4 border-l-emerald-600 flex items-center justify-between">
          <div>
            <p className="text-xs font-semibold text-slate-500">Closed This Quarter</p>
            <p className="text-xl font-bold text-slate-900">14</p>
          </div>
          <CheckCircle2 className="w-6 h-6 text-emerald-600" />
        </Card>
      </div>

      <div className="space-y-4">
        {sampleCAPAs.map((capa) => (
          <Card key={capa.id} className="p-6 space-y-3 text-xs">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div className="flex items-center gap-3">
                <span className="font-mono font-bold text-blue-600 text-sm">{capa.number}</span>
                <span className="text-slate-500 font-medium">Linked Complaint: <span className="font-mono font-semibold text-slate-800">{capa.complaint}</span></span>
                <span className="bg-slate-100 text-slate-700 font-semibold px-2 py-0.5 rounded text-[10px]">{capa.product}</span>
              </div>
              <Badge variant={capa.status === 'In Progress' ? 'warning' : 'info'}>
                {capa.status}
              </Badge>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <p className="font-bold text-slate-700">Root Cause Category ({capa.category})</p>
                <p className="text-slate-600 mt-1">{capa.rootCause}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <p className="font-bold text-slate-700">Corrective Action</p>
                <p className="text-slate-600 mt-1">{capa.corrective}</p>
              </div>
              <div className="bg-slate-50 p-3 rounded-lg border border-slate-200">
                <p className="font-bold text-slate-700">Preventive Action</p>
                <p className="text-slate-600 mt-1">{capa.preventive}</p>
              </div>
            </div>

            <div className="flex items-center justify-between text-[11px] text-slate-400 pt-2 border-t border-slate-100">
              <span>Target Completion Date: <strong className="text-slate-700">{capa.targetDate}</strong></span>
              <span>Assigned Lead: <strong className="text-slate-700">QA Senior Investigator</strong></span>
            </div>
          </Card>
        ))}
      </div>

    </div>
  );
};
