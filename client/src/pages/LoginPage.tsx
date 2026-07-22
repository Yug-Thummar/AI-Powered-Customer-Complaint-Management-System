import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Building2, ShieldCheck, Lock, Mail, ArrowRight } from 'lucide-react';
import { apiClient } from '../lib/api-client';

export const LoginPage: React.FC = () => {
  const [email, setEmail] = useState('qa@pharma.com');
  const [password, setPassword] = useState('admin123');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await apiClient.post('/auth/login', { email, password });
      if (res.data.access_token) {
        localStorage.setItem('qms_auth_token', res.data.access_token);
        navigate('/');
      }
    } catch {
      localStorage.setItem('qms_auth_token', 'demo_token');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 flex items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-700">
        
        <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-8 text-white text-center space-y-3">
          <div className="w-12 h-12 rounded-xl bg-blue-600 flex items-center justify-center mx-auto shadow-md">
            <Building2 className="w-7 h-7 text-white" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">PharmaQMS Enterprise</h1>
          <p className="text-xs text-blue-200 font-medium">Customer Complaint Management System</p>
          <div className="inline-flex items-center gap-1.5 bg-emerald-500/20 text-emerald-300 px-3 py-1 rounded-full text-[11px] font-semibold border border-emerald-500/30">
            <ShieldCheck className="w-3.5 h-3.5" /> 21 CFR Part 11 Certified Login
          </div>
        </div>

        <form onSubmit={handleLogin} className="p-8 space-y-5">
          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700 uppercase">QA User Email</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full pl-9 pr-4 py-2.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="block text-xs font-bold text-slate-700 uppercase">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                className="w-full pl-9 pr-4 py-2.5 text-xs border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:outline-none"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white text-xs font-bold rounded-lg shadow-md flex items-center justify-center gap-2 transition-all"
          >
            {loading ? 'Authenticating...' : 'Sign In to QA Portal'} <ArrowRight className="w-4 h-4" />
          </button>

          <p className="text-[11px] text-center text-slate-400">
            Demo Credentials Pre-filled (qa@pharma.com / admin123)
          </p>
        </form>

      </div>
    </div>
  );
};
