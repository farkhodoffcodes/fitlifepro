import React from 'react';
import { BarChart, Bar, ResponsiveContainer, Cell, XAxis } from 'recharts';

const data = [
  { name: 'MON', val: 40 },
  { name: 'TUE', val: 70 },
  { name: 'WED', val: 50 },
  { name: 'THU', val: 90 },
  { name: 'FRI', val: 60 },
  { name: 'SAT', val: 80 },
  { name: 'SUN', val: 30 },
];

export const ActivityChart: React.FC = () => {
  return (
    <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-100 mb-6">
        <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-gray-800">Activity Progress</h3>
            <span className="text-xs font-bold text-gray-400 flex items-center">
                Weekly ▼
            </span>
        </div>
      <div className="h-40 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data} barSize={6}>
             <XAxis 
                dataKey="name" 
                axisLine={false} 
                tickLine={false} 
                tick={{fontSize: 10, fill: '#9ca3af'}}
                dy={10}
             />
            <Bar dataKey="val" radius={[10, 10, 10, 10]}>
              {data.map((entry, index) => (
                <Cell 
                    key={`cell-${index}`} 
                    fill={index % 2 === 0 ? '#1f2937' : '#f43f5e'} 
                />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};