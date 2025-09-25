import React from 'react';
import type { Ticket } from '../types';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { User, Calendar, Clock, FileText, MoreVertical, Plus } from 'lucide-react';
import { cn } from '../lib/utils';

interface TicketsKanbanViewProps {
  tickets: Ticket[];
}

const TicketsKanbanView: React.FC<TicketsKanbanViewProps> = ({ tickets }) => {
  const statusColumns = [
    { key: 'open', title: 'Open', color: 'border-blue-500 bg-blue-50', addable: true },
    { key: 'assigned', title: 'Assigned', color: 'border-purple-500 bg-purple-50', addable: false },
    { key: 'in-progress', title: 'In Progress', color: 'border-yellow-500 bg-yellow-50', addable: false },
    { key: 'on-hold', title: 'On Hold', color: 'border-orange-500 bg-orange-50', addable: false },
    { key: 'resolved', title: 'Resolved', color: 'border-green-500 bg-green-50', addable: false },
    { key: 'closed', title: 'Closed', color: 'border-gray-500 bg-gray-50', addable: false },
  ];

  const getPriorityColor = (priority: Ticket['priority']) => {
    switch (priority) {
      case 'critical': return 'bg-red-500';
      case 'high': return 'bg-orange-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-green-500';
      default: return 'bg-gray-500';
    }
  };

  const groupTicketsByStatus = () => {
    const grouped: { [key: string]: Ticket[] } = {};
    statusColumns.forEach(col => {
      grouped[col.key] = tickets.filter(ticket => ticket.status === col.key);
    });
    return grouped;
  };

  const groupedTickets = groupTicketsByStatus();

  return (
    <div className="flex space-x-4 overflow-x-auto pb-4 h-[600px]">
      {statusColumns.map((column) => (
        <div key={column.key} className="flex flex-col w-80 flex-shrink-0 h-full">
          {/* Column Header */}
          <div className={cn(
            "p-4 rounded-lg border-l-4 mb-2 sticky top-0 z-10",
            column.color
          )}>
            <div className="flex justify-between items-center">
              <div className="flex items-center space-x-3">
                <h3 className="font-semibold text-gray-900">{column.title}</h3>
                <span className="bg-white rounded-full px-2 py-1 text-xs font-medium min-w-[28px] text-center">
                  {groupedTickets[column.key]?.length || 0}
                </span>
              </div>
              {column.addable && (
                <Button variant="ghost" size="icon" className="h-8 w-8">
                  <Plus className="h-4 w-4" />
                </Button>
              )}
            </div>
          </div>
          
          {/* Tickets Container */}
          <div className={cn(
            "flex-1 overflow-y-auto space-y-3",
            "scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100",
            "pb-4" // Add padding at bottom for scroll space
          )}>
            {groupedTickets[column.key]?.length === 0 ? (
              <div className="text-center py-12 text-gray-400 text-sm border-2 border-dashed border-gray-300 rounded-lg">
                <FileText className="h-8 w-8 mx-auto mb-2 opacity-50" />
                <p>No tickets in this column</p>
                {column.addable && (
                  <Button variant="outline" size="sm" className="mt-2">
                    <Plus className="h-3 w-3 mr-1" />
                    Add Ticket
                  </Button>
                )}
              </div>
            ) : (
              groupedTickets[column.key]?.map((ticket) => (
                <Card 
                  key={ticket.id} 
                  className="hover:shadow-lg transition-all duration-200 cursor-pointer border-l-4 shadow-sm"
                  style={{ borderLeftColor: getPriorityColor(ticket.priority).replace('bg-', '') }}
                >
                  <CardContent className="p-4">
                    {/* Ticket Header */}
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex items-center space-x-2">
                        <div className={cn("w-3 h-3 rounded-full", getPriorityColor(ticket.priority))} />
                        <span className="text-xs font-semibold text-gray-600 bg-gray-100 px-2 py-1 rounded">
                          {ticket.ticketNumber}
                        </span>
                      </div>
                      <Button variant="ghost" size="icon" className="h-6 w-6">
                        <MoreVertical className="h-3 w-3" />
                      </Button>
                    </div>

                    {/* Ticket Content */}
                    <div className="space-y-3">
                      <div>
                        <h4 className="font-semibold text-gray-900 text-sm mb-2 line-clamp-2 leading-tight">
                          {ticket.title}
                        </h4>
                        <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                          {ticket.description}
                        </p>
                      </div>

                      <div className="flex justify-between items-center text-xs">
                        <span className="font-medium text-gray-700 bg-blue-100 px-2 py-1 rounded">
                          Room {ticket.roomNumber}
                        </span>
                        <span className={cn(
                          "px-2 py-1 rounded font-medium capitalize text-xs",
                          ticket.priority === 'critical' ? 'bg-red-100 text-red-800' :
                          ticket.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                          ticket.priority === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                          'bg-green-100 text-green-800'
                        )}>
                          {ticket.priority}
                        </span>
                      </div>

                      {/* Assigned Technician */}
                      {ticket.assignedTo && (
                        <div className="flex items-center space-x-2 text-xs text-gray-600 bg-gray-50 p-2 rounded">
                          <User className="h-3 w-3" />
                          <span className="font-medium truncate">{ticket.assignedTo}</span>
                        </div>
                      )}

                      {/* Timeline */}
                      <div className="flex justify-between items-center text-xs text-gray-500 pt-2 border-t border-gray-100">
                        <div className="flex items-center space-x-1">
                          <Calendar className="h-3 w-3" />
                          <span>{ticket.createdAt.toLocaleDateString()}</span>
                        </div>
                        {ticket.estimatedDuration && (
                          <div className="flex items-center space-x-1">
                            <Clock className="h-3 w-3" />
                            <span>{Math.ceil(ticket.estimatedDuration / 60)}h</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default TicketsKanbanView;