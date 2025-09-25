export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'manager' | 'technician' | 'staff';
  avatar?: string;
  lastActive: Date;
}

export interface Ticket {
  id: string;
  ticketNumber: string;
  roomNumber: string;
  title: string;
  description: string;
  category: 'electrical' | 'plumbing' | 'hvac' | 'furniture' | 'appliance' | 'other';
  priority: 'low' | 'medium' | 'high' | 'critical';
  status: 'open' | 'assigned' | 'in-progress' | 'on-hold' | 'resolved' | 'closed';
  reportedBy: string;
  assignedTo?: string;
  createdAt: Date;
  updatedAt: Date;
  dueDate?: Date;
  estimatedDuration?: number;
  actualDuration?: number;
  attachments?: number;
}

export interface DashboardStats {
  totalTickets: number;
  openTickets: number;
  inProgressTickets: number;
  resolvedToday: number;
  averageResolutionTime: number;
  highPriorityTickets: number;
}

export type ViewMode = 'table' | 'kanban';