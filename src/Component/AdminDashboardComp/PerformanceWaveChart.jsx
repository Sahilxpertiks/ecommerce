import React from 'react';
import {
 AreaChart,
 Area,
 XAxis,
 YAxis,
 Tooltip,
 ResponsiveContainer,
 CartesianGrid,
} from 'recharts';

const data = [
 { name: 'Jan', sales: 4000 },
 { name: 'Feb', sales: 3200 },
 { name: 'Mar', sales: 5000 },
 { name: 'Apr', sales: 4500 },
 { name: 'May', sales: 7000 },
 { name: 'Jun', sales: 6200 },
 { name: 'Jul', sales: 8000 },
];

const PerformanceWaveChart = () => {
 return (
  <div className="bg-white p-6 rounded-2xl  w-full max-w-4xl mx-auto h-[340px]">
   <h2 className="text-xl font-bold mb-4 text-gray-800">Sales Performance</h2>
   <ResponsiveContainer width="100%" height={250}>
    <AreaChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
     <defs>
      <linearGradient id="colorSales" x1="0" y1="0" x2="0" y2="1">
       <stop offset="0%" stopColor="#D10024" stopOpacity={0.5} />
       <stop offset="100%" stopColor="#D10024" stopOpacity={0} />
      </linearGradient>
     </defs>
     <XAxis dataKey="name" />
     <YAxis />
     <CartesianGrid strokeDasharray="3 3" />
     <Tooltip />
     <Area
      type="monotone"
      dataKey="sales"
      stroke="#D10024"
      fill="url(#colorSales)"
      strokeWidth={3}
      animationDuration={1500}
     />
    </AreaChart>
   </ResponsiveContainer>
  </div>
 );
};

export default PerformanceWaveChart;