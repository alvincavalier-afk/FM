
import { Priority, IssueCategory, IssueTemplate } from './types';

export const INITIAL_TEMPLATES: IssueTemplate[] = [
  // --- TECH & SERVER INFRASTRUCTURE ---
  { id: 'asp-01', category: IssueCategory.TECH, symptom: "ASP.NET Session State Loss", flaw: "Users reporting 'Object Reference Not Set' errors after 20 minutes of form inactivity.", priority: Priority.HIGH },
  { id: 'asp-02', category: IssueCategory.TECH, symptom: "ViewState MAC Validation Failure", flaw: "Postback fails on heavy registration forms with a 'Validation of viewstate MAC failed' error.", priority: Priority.HIGH },
  { id: 'asp-03', category: IssueCategory.TECH, symptom: "IIS App Pool Recycle Lag", flaw: "Intermittent 503 Service Unavailable errors during peak registration hours due to rapid worker process recycling.", priority: Priority.HIGH },
  { id: 'asp-04', category: IssueCategory.TECH, symptom: "WebResource.axd Script 404", flaw: "Embedded scripts and styles failing to load, causing broken UI buttons and missing icons.", priority: Priority.MED },
  
  // --- FINANCIAL & TRANSACTIONAL ---
  { id: 'mon-01', category: IssueCategory.MONEY, symptom: "Payment Gateway Callback Timeout", flaw: "Registration marked as 'Unpaid' even though card was successfully charged at the processor.", priority: Priority.HIGH },
  { id: 'mon-02', category: IssueCategory.MONEY, symptom: "Stripe/Authorize.net Batch Desync", flaw: "Daily deposit report in FM 2.0 doesn't match the merchant account settled totals.", priority: Priority.MED },
  { id: 'mon-03', category: IssueCategory.MONEY, symptom: "Legacy Refund Method Deprecation", flaw: "Attempting to refund transactions older than 180 days triggers a generic API error.", priority: Priority.MED },

  // --- OPS & ROSTER MANAGEMENT ---
  { id: 'ops-01', category: IssueCategory.OPS, symptom: "SQL Deadlock on Roster Assign", flaw: "The database locks up when multiple Area Directors try to assign teams simultaneously.", priority: Priority.HIGH },
  { id: 'ops-02', category: IssueCategory.OPS, symptom: "Telerik Grid AJAX Refresh Bug", flaw: "Member search results don't update after editing a profile without a manual page refresh.", priority: Priority.MED },
  { id: 'ops-03', category: IssueCategory.OPS, symptom: "Jersey Inventory Over-Allocation", flaw: "System allows ordering sizes that are marked as out-of-stock in the master warehouse table.", priority: Priority.HIGH },
  { id: 'ops-04', category: IssueCategory.OPS, symptom: "Season Rollover Data Ghosting", flaw: "Active rosters still showing players from the previous season despite 'Finalized' status.", priority: Priority.MED },

  // --- FORMS & USER EXPERIENCE ---
  { id: 'form-01', category: IssueCategory.FORMS, symptom: "ValidationSummary Multi-Fire", flaw: "The error message box appears multiple times on screen when clicking 'Submit' rapidly.", priority: Priority.LOW },
  { id: 'form-02', category: IssueCategory.FORMS, symptom: "Checkbox State Not Persisted", flaw: "Parental waivers and 'Terms of Service' checks are lost if a server-side validation error occurs.", priority: Priority.MED },
  { id: 'form-03', category: IssueCategory.FORMS, symptom: "Input Masking Conflict", flaw: "Phone number field refuses to accept valid area codes due to a legacy jQuery masking conflict.", priority: Priority.LOW },

  // --- MOBILE & BROWSER COMPATIBILITY ---
  { id: 'mob-01', category: IssueCategory.MOBILE, symptom: "Safari 'Back' Cache Issue", flaw: "iPhone users see 'Document Expired' when using the back button during registration.", priority: Priority.MED },
  { id: 'mob-02', category: IssueCategory.MOBILE, symptom: "Fixed Header Overlap", flaw: "Top navigation bar covers the 'Save' button on smaller Android devices in landscape mode.", priority: Priority.LOW },

  // --- HOME & DASHBOARD ---
  { id: 'home-01', category: IssueCategory.HOME, symptom: "Revenue Chart SQL Timeout", flaw: "Dashboard fails to load for large franchises due to unoptimized aggregate queries on the ledger table.", priority: Priority.MED },
  { id: 'home-02', category: IssueCategory.HOME, symptom: "Unread Alert Sync Error", flaw: "Notification bell shows '5 unread' even after all messages have been opened and acknowledged.", priority: Priority.LOW },

  // --- AUTOMATED COMMUNICATIONS ---
  { id: 'tech-01', category: IssueCategory.TECH, symptom: "SMTP MIME Header Corruption", flaw: "Automated schedule emails showing raw HTML tags or '???' characters in Outlook clients.", priority: Priority.HIGH },
  { id: 'tech-02', category: IssueCategory.TECH, symptom: "SMS API Rate Limit Exceeded", flaw: "Weather alerts for morning games are failing to send after the first 500 recipients.", priority: Priority.HIGH }
];
