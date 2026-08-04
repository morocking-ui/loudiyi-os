// lib/audit.ts
// Audit logging system - tracks who did what and when

export type AuditAction = 
  | "view_project_list"
  | "view_project_detail"
  | "create_project"
  | "update_project"
  | "delete_project"
  | "view_task"
  | "create_task"
  | "update_task"
  | "delete_task"
  | "login"
  | "logout"
  | "page_view";

export interface AuditEntry {
  userId: string;
  userName: string;
  action: AuditAction;
  details: Record<string, any>;
  timestamp: Date;
  page?: string;
}

// In-memory log (temporary - will move to database later)
const auditLog: AuditEntry[] = [];

// Function to log an audit entry
export function logAudit(
  userId: string,
  userName: string,
  action: AuditAction,
  details: Record<string, any> = {},
  page?: string
): void {
  const entry: AuditEntry = {
    userId,
    userName,
    action,
    details,
    timestamp: new Date(),
    page: page || (typeof window !== 'undefined' ? window.location.pathname : 'unknown'),
  };

  // Store in memory
  auditLog.push(entry);

  // Also log to console with styling for easy viewing
  console.log(
    `%c📋 AUDIT: ${entry.userName} (${entry.userId})`,
    'background: #1E40AF; color: white; padding: 4px 8px; border-radius: 4px; font-weight: bold;'
  );
  console.log(`  Action: ${entry.action}`);
  console.log(`  Time: ${entry.timestamp.toLocaleString('fr-MA')}`);
  console.log(`  Page: ${entry.page}`);
  console.log(`  Details:`, entry.details);
  console.log('---');

  // Optional: Also send to an API endpoint (for later)
  // sendAuditToServer(entry);
}

// Function to get all audit logs (for debugging)
export function getAuditLog(): AuditEntry[] {
  return auditLog;
}

// Function to clear audit log (for testing)
export function clearAuditLog(): void {
  auditLog.length = 0;
}

// Function to format audit log for display
export function formatAuditLog(entries: AuditEntry[]): string {
  return entries
    .map((entry) => {
      const time = entry.timestamp.toLocaleString('fr-MA');
      return `[${time}] ${entry.userName} - ${entry.action} - ${JSON.stringify(entry.details)}`;
    })
    .join('\n');
}