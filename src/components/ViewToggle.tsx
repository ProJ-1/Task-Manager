import React from 'react';
import { Table, LayoutGrid } from 'lucide-react';
import { Button } from './ui/button';
import type { ViewMode } from '../types';
import { cn } from '../lib/utils';

interface ViewToggleProps {
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
}

const ViewToggle: React.FC<ViewToggleProps> = ({ viewMode, onViewModeChange }) => {
  return (
    <div className="flex bg-gray-100 rounded-lg p-1">
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewModeChange('table')}
        className={cn(
          "flex items-center space-x-2",
          viewMode === 'table' ? "bg-white shadow-sm" : "text-gray-600"
        )}
      >
        <Table className="h-4 w-4" />
        <span>Table View</span>
      </Button>
      <Button
        variant="ghost"
        size="sm"
        onClick={() => onViewModeChange('kanban')}
        className={cn(
          "flex items-center space-x-2",
          viewMode === 'kanban' ? "bg-white shadow-sm" : "text-gray-600"
        )}
      >
        <LayoutGrid className="h-4 w-4" />
        <span>Kanban Board</span>
      </Button>
    </div>
  );
};

export default ViewToggle;