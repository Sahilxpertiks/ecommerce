import React from 'react';
import { FaUsers, FaBox, FaChartLine, FaClock } from 'react-icons/fa';

const AdminDashboardCards = ({data}) => {


return (
 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
  {data.map((card, index) => (
   <div
    key={index}
    className={`p-4 rounded-xl shadow-sm hover:shadow-md transform transition-transform duration-300 hover:scale-[1.02] 
     ${index === 2 
      ? 'bg-[#D10024] text-white min-h-[190px]' 
      : 'bg-white text-black min-h-[150px]'}`}
   >
    <div className="text-sm mb-2">{card.title}</div>
    <div className="text-2xl font-semibold">{card.value}</div>
    <div className="flex items-center gap-2 mt-2">
     <span className={`text-sm font-medium ${card.changeColor}`}>{card.change}</span>
     <span className={`text-xs ${index === 2 ? 'text-white' : 'text-gray-400'}`}>
      {card.changeText}
     </span>
    </div>
    <div className={`w-10 h-10 rounded-full flex items-center justify-center mt-4 ${
     index === 2 ? 'bg-white' : 'bg-[#D10024]'
    } animate-pulse`}>
     {card.icon}
    </div>
   </div>
  ))}
 </div>
);


};

export default AdminDashboardCards;
