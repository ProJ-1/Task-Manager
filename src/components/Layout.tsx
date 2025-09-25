import React, { useState } from 'react';
import Sidebar from './Sidebar';
import TopBar from './TopBar';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Sidebar - Fixed positioning */}
      <div className={cn(
        "flex-shrink-0 transition-all duration-300 ease-in-out z-10",
        isSidebarCollapsed ? "w-16" : "w-64"
      )}>
        <Sidebar 
          isCollapsed={isSidebarCollapsed}
          setIsCollapsed={setIsSidebarCollapsed}
        />
      </div>
      
      {/* Main Content - Flexible width */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <TopBar />
        
        {/* Page Content - Ensure no horizontal overflow */}
        <main className="flex-1 overflow-auto p-6">
          <div className="max-w-full">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;