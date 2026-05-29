import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

const BudgetChart = ({ data }) => {
  const chartData = [
    { name: 'Hotel', value: data.hotel || 0 },
    { name: 'Food', value: data.food || 0 },
    { name: 'Transport', value: data.transport || 0 },
    { name: 'Activities', value: data.activities || 0 },
  ].filter(d => d.value > 0);

  const COLORS = ['#6366f1', '#14b8a6', '#f59e0b', '#ec4899'];

  return (
    <div className="w-full h-64 bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col justify-center">
      <h3 className="text-gray-600 font-medium text-sm mb-2 text-center">Budget Breakdown</h3>
      {chartData.length > 0 ? (
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={60}
              outerRadius={80}
              paddingAngle={5}
              dataKey="value"
            >
              {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value) => `₹${value}`} />
            <Legend verticalAlign="bottom" height={36}/>
          </PieChart>
        </ResponsiveContainer>
      ) : (
         <div className="flex items-center justify-center h-full text-gray-400 text-sm">No budget data</div>
      )}
    </div>
  );
};

export default BudgetChart;
