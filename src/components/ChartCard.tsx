import React from 'react';
import { cn } from '../utils/cn';

interface ChartCardProps {
  title: string;
  children: React.ReactNode;
  className?: string;
  action?: React.ReactNode;
}

const ChartCard: React.FC<ChartCardProps> = ({ 
  title, 
  children, 
  className,
  action 
}) => {
  return (
    <div className={cn(
      'bg-card border border-border rounded-lg p-6 shadow-sm',
      className
    )}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-foreground">{title}</h3>
        {action && <div>{action}</div>}
      </div>
      <div className="min-h-64">
        {children}
      </div>
    </div>
  );
};

export default ChartCard;
