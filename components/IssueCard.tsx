
import React, { useState } from 'react';
import { IssueTemplate, Priority, IssueCategory } from '../types';

interface IssueCardProps {
  template: IssueTemplate;
  onLog: (adName: string, location: string) => void;
}

const IssueCard: React.FC<IssueCardProps> = ({ template, onLog }) => {
  const [adName, setAdName] = useState('');
  const [location, setLocation] = useState('');
  const [isLogging, setIsLogging] = useState(false);

  const getCategoryColor = (cat: IssueCategory) => {
    switch(cat) {
      case IssueCategory.HOME: return 'border-blue-500';
      case IssueCategory.MOBILE: return 'border-slate-500';
      case IssueCategory.FORMS: return 'border-orange-500';
      case IssueCategory.MONEY: return 'border-emerald-500';
      case IssueCategory.OPS: return 'border-violet-500';
      case IssueCategory.TECH: return 'border-rose-500';
      default: return 'border-slate-200';
    }
  };

  const handleLog = () => {
    if (!adName || !location) {
      alert("Please enter both AD Name and Location.");
      return;
    }
    onLog(adName, location);
    setAdName('');
    setLocation('');
    setIsLogging(false);
  };

  return (
    <div className={`bg-white rounded-xl shadow-sm border-t-4 ${getCategoryColor(template.category)} hover:shadow-lg transition-all duration-300 transform hover:-translate-y-1 overflow-hidden group`}>
      <div className="p-5">
        <div className="flex justify-between items-start mb-3">
          <span className="px-2 py-0.5 bg-slate-100 text-[10px] font-black uppercase text-slate-500 rounded tracking-wider">
            {template.category}
          </span>
          {template.priority === Priority.HIGH && (
            <div className="flex items-center space-x-1 text-red-600">
              <span className="text-[10px] font-black uppercase tracking-tighter">High Stakes</span>
              <div className="w-1.5 h-1.5 bg-red-600 rounded-full animate-ping"></div>
            </div>
          )}
        </div>

        <h3 className="text-base font-bold text-slate-800 leading-tight mb-2 group-hover:text-blue-900 transition-colors">
          {template.symptom}
        </h3>
        <p className="text-xs text-slate-500 italic mb-6 leading-relaxed">
          "{template.flaw}"
        </p>

        <div className="space-y-3 pt-4 border-t border-slate-100">
          {!isLogging ? (
            <button 
              onClick={() => setIsLogging(true)}
              className="w-full py-2.5 bg-slate-50 hover:bg-blue-900 hover:text-white text-blue-900 text-xs font-black uppercase tracking-widest rounded-lg transition-all border border-blue-900/10"
            >
              Report Incident
            </button>
          ) : (
            <div className="animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="grid grid-cols-2 gap-2 mb-3">
                <input 
                  type="text" 
                  placeholder="AD Name"
                  value={adName}
                  onChange={(e) => setAdName(e.target.value)}
                  className="px-3 py-2 text-xs border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none w-full bg-slate-50"
                />
                <input 
                  type="text" 
                  placeholder="Location"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="px-3 py-2 text-xs border border-slate-200 rounded-md focus:ring-2 focus:ring-blue-500 outline-none w-full bg-slate-50"
                />
              </div>
              <div className="flex space-x-2">
                <button 
                  onClick={() => setIsLogging(false)}
                  className="flex-1 py-2 text-[10px] font-bold text-slate-400 uppercase tracking-widest hover:text-slate-600 transition-colors"
                >
                  Cancel
                </button>
                <button 
                  onClick={handleLog}
                  className="flex-2 px-6 py-2 bg-blue-900 text-white text-[10px] font-black uppercase tracking-widest rounded-md hover:bg-black transition-all shadow-md"
                >
                  Log It
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default IssueCard;
