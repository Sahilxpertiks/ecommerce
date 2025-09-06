import React, { useEffect, useState } from 'react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ComposedChart,
  Legend,
} from 'recharts';
import PerformanceWaveChart from './PerformanceWaveChart';

const performanceData = [
  { name: 'Jan', views: 35, clicks: 15 },
  { name: 'Feb', views: 65, clicks: 10 },
  { name: 'Mar', views: 45, clicks: 18 },
  { name: 'Apr', views: 70, clicks: 22 },
  { name: 'May', views: 50, clicks: 25 },
  { name: 'Jun', views: 60, clicks: 20 },
  { name: 'Jul', views: 42, clicks: 12 },
  { name: 'Aug', views: 44, clicks: 13 },
  { name: 'Sep', views: 75, clicks: 11 },
  { name: 'Oct', views: 50, clicks: 27 },
  { name: 'Nov', views: 58, clicks: 19 },
  { name: 'Dec', views: 62, clicks: 30 },
];

const PerformanceChart = () => {
  const [transactionData, setTransactionData] = useState([]);

  useEffect(() => {
    const fetchTransactions = async () => {
      try {
        const res = await fetch('https://6834541b464b499636024e5e.mockapi.io/transactions');
        const data = await res.json();

        // Optional: sort and format data
        const formatted = data
          .map(txn => ({
            date: new Date(txn.date).toLocaleDateString('en-US', {
              month: 'short',
              day: 'numeric',
            }),
            amount: Number(txn.amount),
          }))
          .sort((a, b) => new Date(a.date) - new Date(b.date));

        setTransactionData(formatted);
      } catch (error) {
        console.error('Error fetching transactions:', error);
      }
    };

    fetchTransactions();
  }, []);

  return (
    <div className="flex flex-col gap-4">
      {/* Row 1: Performance & Wave Charts */}
      <div className="flex flex-col lg:flex-row gap-4">
        {/* Performance Chart */}
        <div className="bg-white p-6 rounded-xl shadow-md w-full h-[390px] lg:w-[48%]">
          <div className="flex justify-between items-center mb-4">
            <h2 className="font-semibold text-gray-800">Performance</h2>
            <div className="flex gap-2 text-sm text-gray-500">
              <button className="hover:text-[#D10024] font-medium">ALL</button>
              <button className="hover:text-[#D10024]">1M</button>
              <button className="hover:text-[#D10024]">6M</button>
              <button className="hover:text-[#D10024]">1Y</button>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={300}>
            <ComposedChart data={performanceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="name" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar
                dataKey="views"
                fill="#D10024"
                barSize={15}
                radius={[5, 5, 0, 0]}
                animationDuration={800}
              />
              <Line
                type="monotone"
                dataKey="clicks"
                stroke="#22c55e"
                strokeWidth={2}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
                animationDuration={1000}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </div>

        {/* Wave Chart */}
        <div className="w-full lg:w-[50%] bg-white p-6 rounded-xl shadow-md">
          <PerformanceWaveChart />
        </div>
      </div>

      {/* Row 2: Transaction Chart */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="font-semibold text-gray-800 mb-4">Transactions - This Month</h2>
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={transactionData}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="date" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="amount"
              stroke="#D10024"
              strokeWidth={2}
              dot={{ r: 4 }}
              activeDot={{ r: 6 }}
              animationDuration={1000}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default PerformanceChart;
