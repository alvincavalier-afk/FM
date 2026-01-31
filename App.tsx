
import React, { useState, useEffect, useMemo } from 'react';
import Layout from './components/Layout';
import IssueReporter from './components/IssueReporter';
import StatusTracker from './components/StatusTracker';
import Analytics from './components/Analytics';
import { ViewType, Incident, IssueTemplate, IssueCategory, Priority, IncidentStatus } from './types';
import { INITIAL_TEMPLATES } from './constants';

const App: React.FC = () => {
  const [activeView, setActiveView] = useState<ViewType>('report');
  const [incidents, setIncidents] = useState<Incident[]>(() => {
    const saved = localStorage.getItem('fm2_tracker_incidents');
    return saved ? JSON.parse(saved) : [];
  });
  const [templates, setTemplates] = useState<IssueTemplate[]>(() => {
    const saved = localStorage.getItem('fm2_tracker_templates');
    return saved ? JSON.parse(saved) : INITIAL_TEMPLATES;
  });

  // Persist data
  useEffect(() => {
    localStorage.setItem('fm2_tracker_incidents', JSON.stringify(incidents));
  }, [incidents]);

  useEffect(() => {
    localStorage.setItem('fm2_tracker_templates', JSON.stringify(templates));
  }, [templates]);

  const stats = useMemo(() => ({
    total: incidents.length,
    high: incidents.filter(i => i.priority === Priority.HIGH && i.status !== IncidentStatus.RESOLVED).length,
    active: incidents.filter(i => i.status !== IncidentStatus.RESOLVED).length
  }), [incidents]);

  const handleLogIncident = (template: IssueTemplate, adName: string, location: string) => {
    const newIncident: Incident = {
      id: `inc-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
      templateId: template.id,
      symptom: template.symptom,
      description: template.flaw,
      adName,
      location,
      priority: template.priority,
      category: template.category,
      timestamp: Date.now(),
      status: IncidentStatus.SENT
    };
    setIncidents(prev => [newIncident, ...prev]);
  };

  const handleAddCustomTemplate = (symptom: string, description: string) => {
    const newTemplate: IssueTemplate = {
      id: `tmpl-${Date.now()}`,
      category: IssueCategory.TECH,
      symptom,
      flaw: description,
      priority: Priority.MED
    };
    setTemplates(prev => [newTemplate, ...prev]);
  };

  const handleUpdateStatus = (id: string, status: IncidentStatus) => {
    setIncidents(prev => prev.map(inc => inc.id === id ? { ...inc, status } : inc));
  };

  const handleRemoveIncident = (id: string) => {
    setIncidents(prev => prev.filter(inc => inc.id !== id));
  };

  const handleExportCSV = () => {
    if (incidents.length === 0) {
      alert("No data to export.");
      return;
    }
    const headers = ["ID", "Priority", "Category", "Issue", "Reporter", "Location", "Timestamp", "Status"];
    const rows = incidents.map(inc => [
      inc.id,
      inc.priority,
      inc.category,
      `"${inc.symptom.replace(/"/g, '""')}"`,
      `"${inc.adName.replace(/"/g, '""')}"`,
      `"${inc.location.replace(/"/g, '""')}"`,
      new Date(inc.timestamp).toLocaleString(),
      inc.status
    ]);
    
    const csvContent = [headers, ...rows].map(e => e.join(",")).join("\n");
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement("a");
    const url = URL.createObjectURL(blob);
    link.setAttribute("href", url);
    link.setAttribute("download", `FM2_Incident_Export_${new Date().toISOString().split('T')[0]}.csv`);
    link.style.visibility = 'hidden';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <Layout 
      activeView={activeView} 
      setActiveView={setActiveView} 
      stats={stats}
      onExport={handleExportCSV}
    >
      {activeView === 'report' && (
        <IssueReporter 
          templates={templates} 
          onLogIncident={handleLogIncident}
          onAddCustom={handleAddCustomTemplate}
        />
      )}
      {activeView === 'status' && (
        <StatusTracker 
          incidents={incidents} 
          onUpdateStatus={handleUpdateStatus}
          onRemove={handleRemoveIncident}
        />
      )}
      {activeView === 'analytics' && (
        <Analytics incidents={incidents} />
      )}
    </Layout>
  );
};

export default App;
