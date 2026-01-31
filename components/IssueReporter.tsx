
import React, { useState } from 'react';
import { IssueTemplate, IssueCategory, Priority } from '../types';
import IssueCard from './IssueCard';

interface IssueReporterProps {
  templates: IssueTemplate[];
  onLogIncident: (template: IssueTemplate, adName: string, location: string) => void;
  onAddCustom: (symptom: string, description: string) => void;
}

const IssueReporter: React.FC<IssueReporterProps> = ({ templates, onLogIncident, onAddCustom }) => {
  const [search, setSearch] = useState('');
  const [activeCategory, setActiveCategory] = useState<IssueCategory>(IssueCategory.ALL);
  const [showCustomForm, setShowCustomForm] = useState(false);
  const [customSymptom, setCustomSymptom] = useState('');
  const [customDescription, setCustomDescription] = useState('');

  const categories = Object.values(IssueCategory);

  const filteredTemplates = templates.filter(t => {
    const matchesSearch = t.symptom.toLowerCase().includes(search.toLowerCase()) || t.flaw.toLowerCase().includes(search.toLowerCase());
    const matchesCategory = activeCategory === IssueCategory.ALL || t.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCustomSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customSymptom) return;
    onAddCustom(customSymptom, customDescription);
    setCustomSymptom('');
    setCustomDescription('');
    setShowCustomForm(false);
  };

  return (
    <div className="space-y-8 max-w-7xl mx-auto">
      {/* Search and Filters */}
      <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
        <div className="relative mb-6">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-slate-400"></i>
          <input 
            type="text" 
            placeholder="Search problems (e.g. 'refund', 'login', 'email')..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-12 pr-4 py-4 bg-slate-50 border-2 border-slate-100 rounded-xl focus:border-blue-500 outline-none transition-all text-sm font-medium"
          />
        </div>
        
        <div className="flex flex-wrap gap-2">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-[11px] font-black uppercase tracking-widest transition-all border ${
                activeCategory === cat 
                  ? 'bg-blue-900 border-blue-900 text-white shadow-lg' 
                  : 'bg-white border-slate-200 text-slate-500 hover:border-blue-300 hover:text-blue-900'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Custom Issue Entry */}
      <div className="bg-blue-50 border-2 border-dashed border-blue-200 rounded-2xl p-6 text-center">
        {!showCustomForm ? (
          <button 
            onClick={() => setShowCustomForm(true)}
            className="group flex items-center justify-center space-x-3 mx-auto px-8 py-3 bg-white hover:bg-blue-900 hover:text-white border border-blue-200 rounded-xl shadow-sm transition-all text-sm font-black uppercase tracking-widest"
          >
            <i className="fa-solid fa-plus-circle text-blue-500 group-hover:text-white"></i>
            <span>Add Custom Unlisted Issue</span>
          </button>
        ) : (
          <form onSubmit={handleCustomSubmit} className="max-w-xl mx-auto bg-white p-6 rounded-xl shadow-xl border border-blue-100 text-left animate-in zoom-in-95 duration-200">
            <h4 className="text-sm font-black uppercase tracking-widest text-blue-900 mb-4">Report New Anomaly</h4>
            <div className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 tracking-wider">Problem Headline</label>
                <input 
                  type="text" 
                  value={customSymptom}
                  onChange={(e) => setCustomSymptom(e.target.value)}
                  placeholder="e.g. Site crashed during payment"
                  className="w-full p-3 border border-slate-200 rounded-lg text-sm bg-slate-50"
                  required
                />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase text-slate-400 mb-1 tracking-wider">Technical Details</label>
                <textarea 
                  value={customDescription}
                  onChange={(e) => setCustomDescription(e.target.value)}
                  placeholder="Describe the sequence of events..."
                  className="w-full p-3 border border-slate-200 rounded-lg text-sm h-24 bg-slate-50"
                />
              </div>
              <div className="flex justify-end space-x-3 pt-2">
                <button 
                  type="button"
                  onClick={() => setShowCustomForm(false)}
                  className="px-4 py-2 text-xs font-bold text-slate-400 hover:text-slate-600 uppercase tracking-widest"
                >
                  Discard
                </button>
                <button 
                  type="submit"
                  className="px-8 py-2 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-black uppercase tracking-widest rounded-lg shadow-lg transition-all"
                >
                  Save to Catalog
                </button>
              </div>
            </div>
          </form>
        )}
      </div>

      {/* Grid */}
      {filteredTemplates.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredTemplates.map(template => (
            <IssueCard 
              key={template.id} 
              template={template} 
              onLog={(ad, loc) => onLogIncident(template, ad, loc)} 
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-20 bg-white rounded-2xl shadow-sm border border-slate-100">
          <i className="fa-solid fa-ghost text-5xl text-slate-200 mb-4"></i>
          <p className="text-slate-500 font-medium">No issue templates found matching your search.</p>
        </div>
      )}
    </div>
  );
};

export default IssueReporter;
