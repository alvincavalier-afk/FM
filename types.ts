
export enum Priority {
  HIGH = 'High',
  MED = 'Med',
  LOW = 'Low'
}

export enum IssueCategory {
  ALL = 'All',
  HOME = 'Home',
  MOBILE = 'Mobile',
  FORMS = 'Forms',
  MONEY = 'Money',
  OPS = 'Ops',
  TECH = 'Tech'
}

export enum IncidentStatus {
  SENT = 'Sent to Office',
  IN_PROGRESS = 'In Progress',
  RESOLVED = 'Resolved'
}

export interface IssueTemplate {
  id: string | number;
  category: IssueCategory;
  symptom: string;
  flaw: string;
  priority: Priority;
}

export interface Incident {
  id: string;
  templateId: string | number;
  symptom: string;
  adName: string;
  location: string;
  priority: Priority;
  category: IssueCategory;
  timestamp: number;
  status: IncidentStatus;
  description: string;
}

export type ViewType = 'report' | 'status' | 'analytics';
