
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
// Added IncidentStatus to imports to ensure type-safe status checks and resolve potential arithmetic inference issues
import { Incident, IssueCategory, Priority, IncidentStatus } from '../types';

interface AnalyticsProps {
  incidents: Incident[];
}

const Analytics: React.FC<AnalyticsProps> = ({ incidents }) => {
  // Data for Category breakdown
  const categoryData = Object.values(IssueCategory)
    .filter(cat => cat !== IssueCategory.ALL)
    .map(cat => ({
      name: cat,
      count: incidents.filter(i => i.category === cat).length
    }))
    .filter(item => item.count > 0);

  // Data for Priority breakdown
  const priorityData = Object.values(Priority).map(p => ({
    name: p,
    value: incidents.filter(i => i.priority === p).length
  }));

  const COLORS = ['#3b82f6', '#ef4444', '#f59e0b', '#10b981', '#8b5cf6', '#64748b'];
  const PRIORITY_COLORS = {
    [Priority.HIGH]: '#ef4444',
    [Priority.MED]: '#f59e0b',
    [Priority.LOW]: '#10b981'
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Category Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-8 border-b border-slate-100 pb-4">
            Incidents by Segment
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 10, fontWeight: 700}} />
                <YAxis axisLine={false} tickLine={false} tick={{fontSize: 10}} />
                <Tooltip 
                  contentStyle={{borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)'}}
                  cursor={{fill: '#f8fafc'}}
                />
                <Bar dataKey="count" radius={[4, 4, 0, 0]}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Chart */}
        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="text-sm font-black uppercase tracking-widest text-slate-900 mb-8 border-b border-slate-100 pb-4">
            Priority Distribution
          </h3>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={priorityData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={100}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {priorityData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={PRIORITY_COLORS[entry.name as Priority]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend iconType="circle" />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-blue-900 to-blue-800 p-8 rounded-2xl text-white shadow-xl">
          <p className="text-xs font-black uppercase tracking-[0.2em] opacity-70 mb-2">Resolution Rate</p>
          <p className="text-4xl font-black mb-1">
            {incidents.length > 0 ? Math.round((incidents.filter(i => i.status === IncidentStatus.RESOLVED).length / incidents.length) * 100) : 0}%
          </p>
          <div className="w-full bg-blue-700/50 h-2 rounded-full mt-4">
            <div 
              className="bg-emerald-400 h-full rounded-full transition-all duration-1000" 
              style={{width: `${incidents.length > 0 ? (incidents.filter(i => i.status === IncidentStatus.RESOLVED).length / incidents.length) * 100 : 0}%`}}
            ></div>
          </div>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 border-l-8 border-l-red-500">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Avg Age (Active)</p>
          <p className="text-4xl font-black text-slate-800">
            {incidents.filter(i => i.status !== IncidentStatus.RESOLVED).length > 0 
              // Explicitly defining accumulator and current item types to fix arithmetic operation errors in reduce
              ? Math.round(incidents.filter(i => i.status !== IncidentStatus.RESOLVED).reduce((acc: number, curr: Incident) => acc + (Date.now() - curr.timestamp), 0) / (incidents.filter(i => i.status !== IncidentStatus.RESOLVED).length * (1000 * 60 * 60 * 24))) 
              : 0}
            <span className="text-sm font-bold text-slate-400 ml-2">Days</span>
          </p>
        </div>

        <div className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 border-l-8 border-l-indigo-500">
          <p className="text-xs font-black uppercase tracking-widest text-slate-400 mb-2">Top Reporter</p>
          <p className="text-xl font-black text-slate-800 leading-tight">
            {(() => {
              const reporters = incidents.reduce((acc, curr) => {
                acc[curr.adName] = (acc[curr.adName] || 0) + 1;
                return acc;
              }, {} as Record<string, number>);
              // Adding explicit types to sort parameters to avoid arithmetic subtraction errors during the sorting of reporter counts
              const top = Object.entries(reporters).sort((a: [string, number], b: [string, number]) => b[1] - a[1])[0];
              return top ? `${top[0]} (${top[1]})` : "None";
            })()}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
