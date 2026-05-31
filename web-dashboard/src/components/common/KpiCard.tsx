import { ReactNode } from 'react';

interface KpiCardProps {
  title: string;
  value: number;
  icon: ReactNode;
  color: string;
}

export const KpiCard = ({ title, value, icon, color }: KpiCardProps) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color} text-white`}>
          {icon}
        </div>
      </div>
      <div className="text-3xl font-bold text-gray-800">{value}</div>
      <div className="text-sm text-gray-500 mt-1">{title}</div>
    </div>
  );
};