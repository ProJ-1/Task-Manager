import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import type { DashboardStats as DashboardStatsType } from '../types';
import { Wrench, Clock, AlertTriangle, CheckCircle } from 'lucide-react';

interface DashboardStatsProps {
  stats: DashboardStatsType;
}

const DashboardStats: React.FC<DashboardStatsProps> = ({ stats }) => {
  const statCards = [
    {
      title: 'Total Tickets',
      value: stats.totalTickets,
      icon: Wrench,
      description: 'All time',
      color: 'text-blue-600',
    },
    {
      title: 'Open Tickets',
      value: stats.openTickets,
      icon: AlertTriangle,
      description: 'Requiring attention',
      color: 'text-orange-600',
    },
    {
      title: 'In Progress',
      value: stats.inProgressTickets,
      icon: Clock,
      description: 'Being worked on',
      color: 'text-yellow-600',
    },
    {
      title: 'Resolved Today',
      value: stats.resolvedToday,
      icon: CheckCircle,
      description: 'Completed today',
      color: 'text-green-600',
    },
  ];

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat) => (
        <Card key={stat.title}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <stat.icon className={`h-4 w-4 ${stat.color}`} />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
};

export default DashboardStats;