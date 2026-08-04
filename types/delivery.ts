export type DeliveryStatus = "scheduled" | "in-transit" | "delivered" | "delayed";

export interface Delivery {
  id: string;
  projectId: string;      // links back to a Project
  clientName: string;
  address: string;
  scheduledDate: string;  // ISO date string
  status: DeliveryStatus;
  driverName?: string;
  notes?: string;
}