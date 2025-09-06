import React from "react";
import AdminNavbar from "../AdminNavbar";
import AdminDashboardCards from "../AdminDashboardCards";
import PerformanceChart from "../PerformanceChart";
import { FaBox, FaChartLine, FaClock, FaUsers } from "react-icons/fa";

const AdminDashboard = () => {
  const cardsData = [
    {
     title: 'Total User',
     value: '9,584',
     icon: <FaUsers className="text-white" />,
     change: '+6.3%',
     changeText: 'Up from yesterday',
     changeColor: 'text-[#D10024]',
     bg: 'bg-[#D10024] text-[#D1024]',
    },
    {
     title: 'Total Order',
     value: '568',
     icon: <FaBox className="text-white" />,
     change: '+1.7%',
     changeText: 'Up from past week',
     changeColor: 'text-[#D10024]',
     bg: 'bg-[#D10024] text-yellow-500',
    },
    {
     title: 'Total Sales',
     value: '$64,784',
     icon: <FaChartLine className="text-[#D10024]" />,
     change: '-2.8%',
     changeText: 'Down from yesterday',
     changeColor: 'text-white',
     bg: 'bg-[#D10024] text-cyan-500',
    },
    {
     title: 'Total Pending',
     value: '203',
     icon: <FaClock className="text-white bg-[#D10024]" />,
     change: '+1.3%',
     changeText: 'Up from yesterday',
     changeColor: 'text-[#D10024]',
     bg: 'bg-[#D10024] text-purple-500',
    },
    {
     title: 'Today Sales',
     value: '$200',
     icon: <FaChartLine className="text-white bg-[#D10024]" />,
     change: '+1.3%',
     changeText: 'Up from yesterday',
     changeColor: 'text-[#D10024]',
     bg: 'bg-[#D10024] text-purple-500',
    },
    {
      title: 'Today Order',
      value: '568',
      icon: <FaBox className="text-white" />,
      change: '+1.7%',
      changeText: 'Up from past week',
      changeColor: 'text-[#D10024]',
      bg: 'bg-[#D10024] text-yellow-500',
     },
   ];
  return (
    <div>
      <div className=" flex-1">
        <AdminDashboardCards data={cardsData}/>
        <PerformanceChart />
      </div>
    </div>
  );
};

export default AdminDashboard;
