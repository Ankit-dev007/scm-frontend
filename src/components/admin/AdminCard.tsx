import React from 'react';

interface AdminCardProps {
  children: React.ReactNode;
  title?: string;
  className?: string;
  action?: React.ReactNode;
}

export default function AdminCard({ children, title, className = '', action }: AdminCardProps) {
  return (
    <div className={`bg-white rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-gray-100 ${className}`}>
      {title && (
          <div className="px-8 py-6 border-b border-gray-50 flex justify-between items-center">
              <h3 className="text-lg font-serif font-bold text-gray-900">{title}</h3>
              {action && <div>{action}</div>}
          </div>
      )}
      <div className="p-8">
        {children}
      </div>
    </div>
  );
}
