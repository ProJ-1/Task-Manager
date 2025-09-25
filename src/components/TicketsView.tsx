import React, { useState } from 'react';
import type { Ticket, ViewMode } from '../types';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import ViewToggle from './ViewToggle';
import TicketsTableView from './TicketsTableView';
import TicketsKanbanView from './TicketsKanbanView';
import { Plus, Filter, Download } from 'lucide-react';
import { cn } from '../lib/utils';

interface TicketsViewProps {
  tickets: Ticket[];
}

const TicketsView: React.FC<TicketsViewProps> = ({ tickets }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('table');
  const [filter, setFilter] = useState('all');

  const filters = [
    { key: 'all', label: 'All' },
    { key: 'open', label: 'Open' },
    { key: 'in-progress', label: 'In Progress' },
    { key: 'high', label: 'High Priority' },
  ];

  const filteredTickets = tickets.filter(ticket => {
    if (filter === 'all') return true;
    if (filter === 'open') return ticket.status === 'open';
    if (filter === 'in-progress') return ticket.status === 'in-progress';
    if (filter === 'high') return ticket.priority === 'high' || ticket.priority === 'critical';
    return true;
  });

  return (
    <Card className="w-full">
      <CardHeader>
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between space-y-4 lg:space-y-0">
          <CardTitle className="text-xl">Maintenance Tickets</CardTitle>
          
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            {/* Filter Buttons */}
            <div className="flex bg-gray-100 rounded-lg p-1">
              {filters.map((filterItem) => (
                <Button
                  key={filterItem.key}
                  variant="ghost"
                  size="sm"
                  onClick={() => setFilter(filterItem.key)}
                  className={cn(
                    "text-xs px-2",
                    filter === filterItem.key ? "bg-white shadow-sm" : "text-gray-600"
                  )}
                >
                  {filterItem.label}
                </Button>
              ))}
            </div>

            {/* View Toggle */}
            <ViewToggle viewMode={viewMode} onViewModeChange={setViewMode} />

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                <Filter className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Filter</span>
              </Button>
              <Button variant="outline" size="sm" className="flex-1 sm:flex-none">
                <Download className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">Export</span>
              </Button>
              <Button size="sm" className="flex-1 sm:flex-none">
                <Plus className="h-4 w-4 sm:mr-2" />
                <span className="hidden sm:inline">New Ticket</span>
              </Button>
            </div>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="w-full overflow-hidden">
        {/* Tickets Count */}
        <div className="mb-4 text-sm text-gray-600">
          Showing {filteredTickets.length} of {tickets.length} tickets
        </div>

        {/* View Content */}
        <div className="w-full overflow-x-auto">
          {viewMode === 'table' ? (
            <TicketsTableView tickets={filteredTickets} />
          ) : (
            <TicketsKanbanView tickets={filteredTickets} />
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default TicketsView;