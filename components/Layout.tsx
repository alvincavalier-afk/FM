
import React from 'react';
import { ViewType } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeView: ViewType;
  setActiveView: (view: ViewType) => void;
  stats: {
    total: number;
    high: number;
    active: number;
  };
  onExport: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeView, setActiveView, stats, onExport }) => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="bg-blue-900 text-white shadow-xl sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <div className="flex items-center space-x-3 group cursor-pointer" onClick={() => setActiveView('report')}>
            <div className="bg-white p-1 rounded-md transform group-hover:scale-110 transition-transform">
              <span className="text-blue-900 font-black text-xl px-1">i9</span>
            </div>
            <div>
              <h1 className="text-lg font-black uppercase tracking-widest leading-none">FM 2.0</h1>
              <p className="text-[10px] uppercase font-bold text-blue-200 tracking-[0.2em]">Enterprise Tracker</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-2 md:space-x-6">
            <button 
              onClick={() => setActiveView('report')} 
              className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeView === 'report' ? 'bg-blue-800 text-white shadow-inner' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}
            >
              <i className="fa-solid fa-bug mr-2"></i>Report
            </button>
            <button 
              onClick={() => setActiveView('status')} 
              className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeView === 'status' ? 'bg-blue-800 text-white shadow-inner' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}
            >
              <i className="fa-solid fa-list-check mr-2"></i>Status
            </button>
            <button 
              onClick={() => setActiveView('analytics')} 
              className={`px-3 py-2 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeView === 'analytics' ? 'bg-blue-800 text-white shadow-inner' : 'text-blue-200 hover:text-white hover:bg-blue-800/50'}`}
            >
              <i className="fa-solid fa-chart-line mr-2"></i>Analytics
            </button>
          </div>
        </div>
      </nav>

      {/* Quick Stats Bar */}
      <div className="bg-white border-b border-slate-200 shadow-sm overflow-x-auto">
        <div className="container mx-auto py-4 px-4 flex justify-between items-center min-w-[640px]">
          <div className="flex space-x-12">
            <div>
              <p className="text-[10px] text-slate-500 uppercase font-black tracking-widest mb-1">Total Logs</p>
              <p className="text-2xl font-black text-slate-800 leading-none">{stats.total}</p>
            </div>
            <div>
              <p className="text-[10px] text-red-500 uppercase font-black tracking-widest mb-1">Critical Issues</p>
              <div className="flex items-baseline space-x-2">
                <p className="text-2xl font-black text-red-600 leading-none">{stats.high}</p>
                <div className="w-2 h-2 bg-red-600 rounded-full animate-pulse"></div>
              </div>
            </div>
            <div>
              <p className="text-[10px] text-blue-500 uppercase font-black tracking-widest mb-1">Active Queue</p>
              <p className="text-2xl font-black text-blue-600 leading-none">{stats.active}</p>
            </div>
          </div>
          
          <button 
            onClick={onExport}
            className="flex items-center space-x-2 bg-slate-800 hover:bg-black text-white px-5 py-2 rounded-full text-xs font-bold uppercase tracking-widest transition-all shadow-md active:scale-95"
          >
            <i className="fa-solid fa-file-csv"></i>
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>

      <footer className="bg-slate-100 border-t border-slate-200 py-6">
        <div className="container mx-auto px-4 text-center">
          <p className="text-xs text-slate-500 font-medium">© 2024 FM 2.0 Enterprise Support Division. Confidential Data.</p>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
