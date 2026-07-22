import React from 'react';
import { NavLink } from 'react-router-dom';
import { 
  FileText, 
  PlusCircle, 
  ShieldCheck, 
  BarChart3, 
  CheckSquare, 
  Building2,
  Settings
} from 'lucide-react';

export const Navbar: React.FC = () => {
  const navItems = [
    { to: '/', label: 'Dashboard', icon: BarChart3 },
    { to: '/log-complaint', label: 'Log Complaint', icon: PlusCircle },
    { to: '/complaints', label: 'Complaints Register', icon: FileText },
    { to: '/capas', label: 'CAPA Management', icon: CheckSquare },
    { to: '/settings', label: 'Settings', icon: Settings },
  ];

  return (
    <header className="bg-white border-b border-slate-200 sticky top-0 z-40 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          {/* Brand Logo & Name */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-lg bg-blue-600 flex items-center justify-center text-white shadow-sm font-bold text-lg">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-bold text-slate-900 tracking-tight text-base">PharmaQMS</span>
                <span className="bg-blue-50 text-blue-700 text-[10px] font-bold px-1.5 py-0.5 rounded border border-blue-200 uppercase">API & FDF</span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">Quality Assurance Complaint Module</p>
            </div>
          </div>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-3.5 py-2 rounded-md text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-blue-50 text-blue-600 font-bold'
                      : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
                  }`
                }
              >
                <item.icon className="w-4 h-4" />
                {item.label}
              </NavLink>
            ))}
          </nav>

          {/* Compliance & User Profile */}
          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-1.5 bg-emerald-50 text-emerald-700 text-xs font-medium px-2.5 py-1 rounded-full border border-emerald-200">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>21 CFR Part 11 Compliant</span>
            </div>
            <div className="flex items-center gap-2 border-l border-slate-200 pl-4">
              <div className="w-8 h-8 rounded-full bg-slate-800 text-white flex items-center justify-center font-semibold text-xs">
                SJ
              </div>
              <div className="text-xs hidden sm:block">
                <p className="font-semibold text-slate-800">Dr. Sarah Jenkins</p>
                <p className="text-[10px] text-slate-500">QA Director</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
};
