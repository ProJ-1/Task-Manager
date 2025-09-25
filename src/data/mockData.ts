import type { User, Ticket, DashboardStats } from '../types';

export const mockUsers: User[] = [
  {
    id: '1',
    name: 'Jimias Ndebele',
    email: 'sarah@hotel.com',
    role: 'admin',
    lastActive: new Date('2024-01-15T10:30:00'),
  },
  {
    id: '2',
    name: 'Mike Chen',
    email: 'mike@hotel.com',
    role: 'technician',
    lastActive: new Date('2024-01-15T09:15:00'),
  },
  {
    id: '3',
    name: 'Emma Davis',
    email: 'emma@hotel.com',
    role: 'staff',
    lastActive: new Date('2024-01-15T08:45:00'),
  },
];

export const mockTickets: Ticket[] = [
  {
    id: '1',
    ticketNumber: 'MAINT-2024-001',
    roomNumber: '101',
    title: 'AC not cooling',
    description: 'Guest reported AC blowing warm air in room 101',
    category: 'hvac',
    priority: 'high',
    status: 'in-progress',
    reportedBy: 'Emma Davis',
    assignedTo: 'Mike Chen',
    createdAt: new Date('2024-01-15T08:00:00'),
    updatedAt: new Date('2024-01-15T09:30:00'),
    dueDate: new Date('2024-01-15T18:00:00'),
    estimatedDuration: 120,
  },
  {
    id: '2',
    ticketNumber: 'MAINT-2024-002',
    roomNumber: '205',
    title: 'Leaky faucet',
    description: 'Bathroom faucet dripping continuously',
    category: 'plumbing',
    priority: 'medium',
    status: 'open',
    reportedBy: 'Emma Davis',
    createdAt: new Date('2024-01-15T09:15:00'),
    updatedAt: new Date('2024-01-15T09:15:00'),
  },

   {
    id: '5',
    ticketNumber: 'MAINT-2024-005',
    roomNumber: '301',
    title: 'Broken bed frame',
    description: 'Bed frame cracked on one side, needs replacement',
    category: 'furniture',
    priority: 'medium',
    status: 'open',
    reportedBy: 'Emma Davis',
    createdAt: new Date('2024-01-15T11:00:00'),
    updatedAt: new Date('2024-01-15T11:00:00'),
    estimatedDuration: 45,
  },

    {
    id: '6',
    ticketNumber: 'MAINT-2024-006',
    roomNumber: '415',
    title: 'Toilet constantly running',
    description: 'Toilet continues running after flush',
    category: 'plumbing',
    priority: 'high',
    status: 'assigned',
    reportedBy: 'Emma Davis',
    assignedTo: 'Mike Chen',
    createdAt: new Date('2024-01-15T10:30:00'),
    updatedAt: new Date('2024-01-15T10:45:00'),
    estimatedDuration: 30,
  },

  
  // Add more mock tickets as needed...
];

export const mockStats: DashboardStats = {
  totalTickets: 156,
  openTickets: 12,
  inProgressTickets: 8,
  resolvedToday: 5,
  averageResolutionTime: 4.2,
  highPriorityTickets: 3,
};