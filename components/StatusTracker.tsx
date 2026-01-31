
import React, { useState } from 'react';
import { Incident, IncidentStatus, Priority } from '../types';
import { getIssueInsight } from '../services/geminiService';

interface StatusTrackerProps {
  incidents: Incident[];
  onUpdateStatus: (id: string, status: IncidentStatus) => void;
  onRemove: (id: string) => void;
}

const StatusTracker: React.FC<StatusTrackerProps> = ({ incidents, onUpdateStatus, onRemove }) => {
  const [insightLoading, setInsightLoading] = useState<string | null>(null);
  const [insightContent, setInsightContent] = useState<Record<string, string>>({});

  const fetchInsight = async (incident: Incident) => {
    if (insightContent[incident.id]) return;
    setInsightLoading(incident.id);
    const insight = await getIssueInsight(incident);
    setInsightContent(prev => ({ ...prev, [incident.id]: insight }));
    setInsightLoading(null);
  };

  const getAge = (timestamp: number) => {
    const diff = Date.now() - timestamp;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor(diff / (1000 * 60 * 60)) % 24;
    
    if (days > 0) return `${days}d`;
    if (hours > 0) return `${hours}h`;
    return 'Just now';
  };

  const getPriorityColor = (p: Priority) => {
    switch(p) {
      case Priority.HIGH: return 'text-red-600 bg-red-50';
      case Priority.MED: return 'text-amber-600 bg-amber-50';
      case Priority.LOW: return 'text-slate-600 bg-slate-50';
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-slate-900 text-white">
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Priority</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Timestamp</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Issue & System Note</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Reporter / Territory</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest">Control</th>
              <th className="px-6 py-4 text-[10px] font-black uppercase tracking-widest text-center">AI Agent</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {incidents.length > 0 ? (
              incidents.map(incident => (
                <tr key={incident.id} className={`group hover:bg-slate-50/80 transition-colors ${incident.status === IncidentStatus.RESOLVED ? 'opacity-50' : ''}`}>
                  <td className="px-6 py-5 align-top">
                    <span className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter shadow-sm ${getPriorityColor(incident.priority)}`}>
                      {incident.priority}
                    </span>
                  </td>
                  <td className="px-6 py-5 align-top">
                    <div className="flex flex-col">
                      <span className="text-xs font-bold text-slate-700">{getAge(incident.timestamp)}</span>
                      <span className="text-[9px] text-slate-400 font-medium">Age</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 align-top max-w-md">
                    <p className="text-sm font-black text-slate-800 mb-1">{incident.symptom}</p>
                    <p className="text-[11px] text-slate-500 line-clamp-2 italic leading-relaxed">
                      {incident.description || 'No additional details provided.'}
                    </p>
                  </td>
                  <td className="px-6 py-5 align-top">
                    <div className="flex flex-col">
                      <span className="text-xs font-black text-slate-700">{incident.adName}</span>
                      <span className="text-[10px] text-slate-500 font-bold uppercase tracking-tight">{incident.location}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5 align-top">
                    <div className="flex flex-col space-y-2">
                      <select 
                        value={incident.status}
                        onChange={(e) => onUpdateStatus(incident.id, e.target.value as IncidentStatus)}
                        className={`text-[10px] font-black uppercase p-2 border rounded-md outline-none transition-all shadow-sm ${
                          incident.status === IncidentStatus.RESOLVED ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-white text-slate-700'
                        }`}
                      >
                        {Object.values(IncidentStatus).map(s => <option key={s} value={s}>{s}</option>)}
                      </select>
                      <button 
                        onClick={() => { if(confirm('Erase this log permanently?')) onRemove(incident.id); }}
                        className="text-[9px] font-bold text-red-400 hover:text-red-700 uppercase tracking-widest text-left pl-2 opacity-0 group-hover:opacity-100 transition-opacity"
                      >
                        Remove Log
                      </button>
                    </div>
                  </td>
                  <td className="px-6 py-5 align-top text-center">
                    {!insightContent[incident.id] ? (
                      <button 
                        onClick={() => fetchInsight(incident)}
                        disabled={insightLoading === incident.id}
                        className="p-3 bg-blue-50 text-blue-600 rounded-full hover:bg-blue-600 hover:text-white transition-all shadow-inner disabled:opacity-50"
                        title="Get AI Technical Insight"
                      >
                        {insightLoading === incident.id ? (
                          <i className="fa-solid fa-circle-notch animate-spin"></i>
                        ) : (
                          <i className="fa-solid fa-robot"></i>
                        )}
                      </button>
                    ) : (
                      <div className="text-left bg-blue-50/50 p-3 rounded-xl border border-blue-100 animate-in fade-in zoom-in-95">
                        <div className="flex items-center space-x-2 mb-1">
                          <i className="fa-solid fa-robot text-[10px] text-blue-600"></i>
                          <span className="text-[9px] font-black uppercase text-blue-600">System Insight</span>
                        </div>
                        <p className="text-[10px] text-slate-700 leading-normal italic">
                          {insightContent[incident.id]}
                        </p>
                      </div>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={6} className="px-6 py-20 text-center text-slate-400 italic font-medium">
                  The status queue is currently empty. No active logs to monitor.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StatusTracker;
