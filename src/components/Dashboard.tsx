import React from 'react';
import DashboardStats from './DashboardStats';
import TicketsView from './TicketsView';
import { mockStats, mockTickets } from '../data/mockData';

const Dashboard: React.FC = () => {
  return (
    <div className="space-y-6 w-full max-w-full">
      {/* Header */}
      <div className="w-full">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">Maintenance Dashboard</h1>
        <p className="text-gray-600 mt-1 text-sm sm:text-base">
          Overview of maintenance operations and ticket status
        </p>
      </div>

      {/* Stats Cards */}
      <div className="w-full">
        <DashboardStats stats={mockStats} />
      </div>
      
      {/* Tickets View */}
      <div className="w-full">
        <TicketsView tickets={mockTickets} />
      </div>
    </div>
  );
};

export default Dashboard;