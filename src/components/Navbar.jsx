import React from 'react';
import { Activity, Brain, ShieldCheck } from 'lucide-react';

const Navbar = ({ onNavigateHome, onNavigateEnhancement, onNavigateForm }) => {
  return (
    <nav className="sticky top-0 z-50 glass border-b border-white/20 px-6 py-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={onNavigateHome}
        >
          <div className="bg-medical-600 p-2 rounded-xl group-hover:bg-medical-500 transition-colors shadow-lg shadow-medical-500/20">
            <Brain className="text-white w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-slate-800 leading-tight">NeuroGuard AI</h1>
            <p className="text-[10px] text-medical-600 font-bold uppercase tracking-widest leading-none">Detection System</p>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-slate-500 uppercase tracking-widest">
          <button onClick={onNavigateHome} className="hover:text-medical-600 transition-colors">Home</button>
          <button onClick={onNavigateEnhancement} className="hover:text-medical-600 transition-colors">Image Enhancement</button>
          <button onClick={onNavigateForm} className="hover:text-medical-600 transition-colors">Test Tumor</button>
        </div>

        <div className="flex items-center gap-3 bg-medical-50 px-4 py-2 rounded-full border border-medical-100">
          <ShieldCheck className="w-4 h-4 text-medical-600" />
          <span className="text-xs font-semibold text-medical-700">Verified AI Model v2.4</span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
