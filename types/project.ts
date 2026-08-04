export interface Project {
  id: string;
  name: string;
  nameAr?: string;        // Arabic name (optional)
  clientName: string;
  status: "active" | "attention" | "completed" | "delayed";
  startDate: string;
  deliveryDate?: string;
  progress: number;       // 0-100
  location?: string;
  description?: string;
}