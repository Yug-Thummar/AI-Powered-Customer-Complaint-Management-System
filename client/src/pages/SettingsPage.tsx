import React, { useState } from 'react';
import { Card } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { ShieldCheck, Moon, Sun, Cpu } from 'lucide-react';

export const SettingsPage: React.FC = () => {
  const [darkMode, setDarkMode] = useState(false);
  const [groqModel, setGroqModel] = useState('gemma2-9b-it');

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      
      <div>
        <h1 className="text-2xl font-bold text-slate-900">QMS System Settings</h1>
        <p className="text-xs text-slate-500 font-medium">Compliance, LLM Model Configuration & Audit Trails</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Compliance Card */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-emerald-700">
            <ShieldCheck className="w-5 h-5" />
            <h3 className="font-bold text-sm">21 CFR Part 11 Audit Trail Engine</h3>
          </div>
          <div className="text-xs space-y-2 text-slate-600">
            <p><strong>Electronic Signatures:</strong> ENFORCED (SHA-256 Hashes)</p>
            <p><strong>Database Mutation Ledger:</strong> Active (PostgreSQL / SQLite)</p>
            <p><strong>Retention Period:</strong> 10 Years (FDA Standard)</p>
          </div>
        </Card>

        {/* AI Model Card */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center gap-2 text-blue-600">
            <Cpu className="w-5 h-5" />
            <h3 className="font-bold text-sm">LangGraph & Groq API LLM Settings</h3>
          </div>
          <div className="text-xs space-y-3">
            <div>
              <label className="block font-semibold text-slate-700 mb-1">Active LLM Model</label>
              <select
                value={groqModel}
                onChange={(e) => setGroqModel(e.target.value)}
                className="w-full text-xs p-2 border border-slate-300 rounded bg-white"
              >
                <option value="gemma2-9b-it">gemma2-9b-it (Groq Fast Inference)</option>
                <option value="llama3-70b-8192">llama3-70b-8192 (High Capacity)</option>
                <option value="mixtral-8x7b-32768">mixtral-8x7b-32768</option>
              </select>
            </div>
            <p className="text-slate-500 text-[11px]">Groq API Key status: <span className="text-emerald-600 font-bold">Configured in .env</span></p>
          </div>
        </Card>

        {/* Theme Settings Card */}
        <Card className="p-6 space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-slate-800">
              {darkMode ? <Moon className="w-5 h-5" /> : <Sun className="w-5 h-5 text-amber-500" />}
              <h3 className="font-bold text-sm">Appearance & Theme</h3>
            </div>
            <Button size="sm" variant="outline" onClick={toggleDarkMode}>
              Toggle {darkMode ? 'Light Mode' : 'Dark Mode'}
            </Button>
          </div>
          <p className="text-xs text-slate-500">Enable high-contrast dark theme for low-light cleanroom operations.</p>
        </Card>

      </div>

    </div>
  );
};
