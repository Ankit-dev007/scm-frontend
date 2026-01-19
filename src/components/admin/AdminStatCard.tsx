import React from 'react';
import { IconType } from 'react-icons';

interface AdminStatCardProps {
  label: string;
  value: string | number;
  icon: IconType;
  trend?: string;
  trendUp?: boolean;
}

export default function AdminStatCard({ label, value, icon: Icon, trend, trendUp }: AdminStatCardProps) {
  return (
    <div className="bg-white p-6 rounded-xl shadow-[0_2px_10px_rgba(0,0,0,0.02)] border border-gray-100 flex items-start justify-between hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-shadow duration-300">
      <div>
        <p className="text-xs font-bold uppercase tracking-wider text-gray-400 mb-2">{label}</p>
        <h3 className="text-3xl font-serif font-bold text-gray-900 leading-none">{value}</h3>
        {trend && (
            <div className={`flex items-center mt-3 text-xs font-medium ${trendUp ? 'text-green-600' : 'text-red-500'}`}>
                {trendUp ? '↑' : '↓'} {trend}
            </div>
        )}
      </div>
      <div className="p-3 bg-gray-50 rounded-lg text-gray-600">
        <Icon className="w-6 h-6" />
      </div>
    </div>
  );
}
