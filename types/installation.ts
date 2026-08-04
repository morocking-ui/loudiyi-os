export type InstallationStatus = "scheduled" | "in-progress" | "completed" | "delayed";

export interface Installation {
  id: string;
  projectId: string;      // links back to a Project
  clientName: string;
  address: string;
  scheduledDate: string;  // ISO date string
  status: InstallationStatus;
  teamAssigned?: string;
  notes?: string;
}