import React from "react";
import {FaTachometerAlt, FaBox, FaUsers, FaChartLine, FaClipboardList, FaChartPie, FaCog, FaSearch, FaBell, FaEllipsisV,FaOpencart} from "react-icons/fa";

const Sidebar = () => (
 <aside className="w-60 bg-gray-100 min-h-screen p-4">
  <div className="text-2xl font-bold mb-10">Electro.</div>
  <nav className="space-y-4">
   <SidebarItem label="Dashboard" icon={<FaTachometerAlt/>} active />
   <SidebarItem label="Products" icon={<FaBox />} />
   <SidebarItem label="Users" icon={<FaUsers />} />
   <SidebarItem label="Sales" icon={<FaChartLine />} />
   <SidebarItem label="Orders" icon={<FaClipboardList />} />
   <SidebarItem label="Analysis" icon={<FaChartPie />} />
   <SidebarItem label="Setting" icon={<FaCog />} />
  </nav>
 </aside>
);

const SidebarItem = ({ label, icon, active }) => (
 <div
  className={`flex items-center gap-3 px-4 py-2 rounded-lg cursor-pointer 
   ${active ? 'bg-[#D10024] text-white' : 'text-gray-700 hover:bg-[#f7dee2]'}`}
 >
  <span className="text-lg text-[#D10024]">{icon}</span>
  <span className="text-sm font-medium">{label}</span>
 </div>
);


const TopBar = () => (
 <div className="flex items-center justify-between px-6 py-4 bg-white" 
 style={{
 background: 'linear-gradient(135deg, #fff, #fef3f5)',
 boxShadow: '0 4px 4px -2px #f7dee2',
 transition: 'box-shadow 0.3s ease',
}}

  >
  <div className="flex items-center justify-between space-x-12 w-[60%]">
   <h1 className="text-xl font-bold">Find Products</h1>
   <div className="relative w-[75%]">
    <input type="text" placeholder="Search..." className="bg-gray-100 rounded-full pl-10 pr-12 py-2 w-full outline-none focus:ring-2 focus:ring-[#D10024]" />
    <FaSearch className="absolute left-3 top-2.5 text-gray-400" />
   </div>
  </div>
  <div className="flex items-center space-x-4 ">
    <button className="bg-gray-100 p-2 rounded-full">
   <FaBell className="text-lg text-[#D10024] cursor-pointer " />
   </button>
   <button className="bg-gray-100 p-2 rounded-full">
    <FaOpencart className="text-[#D10024]"/>
   </button>
   <div className="flex items-center space-x-4">
    <img src="https://placehold.co/32x32" className="rounded-full" alt="user" />
    <div className="text-sm">
     <div>Diet Lam</div>
     <div className="text-gray-400">Admin</div>
    </div>
   </div>
  </div>
 </div>
);

const OfferBanner = () => (
 <div className="bg-[#f7dee2] rounded-lg py-0 px-4 flex justify-between items-center mt-2">
  <div className="pl-4">
   <h2 className="text-xl font-bold mb-2">Grab your offer now and save!</h2>
   <p className="mb-4 text-sm">Get up to 8 months free and unlock premium perks, exclusive offers, discounts, and early access.</p>
   <button className="bg-[#D10024] text-white px-4 py-2 rounded-full font-semibold">Invite friend</button>
  </div>
  <div className="text-center pr-12">
   <div className=" p-3 rounded-full text-3xl text-[#D10024] font-bold">50% OFF</div>
   <img src="https://placehold.co/300x150" className="mt-4" alt="offer" />
  </div>
 </div>
);

const DashboardSummary = () => (
 <div className="grid grid-cols-3 gap-4 mt-6">
  <SummaryCard title="Total Revenue" value="$5,893.97" subtitle="This week" delta="6.6%" />
  <SummaryCard title="Total Sales" value="$8.2K" subtitle="This month" delta="14.6%" />
  <SummaryCard title="In Escrow" value="$5.8K" subtitle="This week" delta="5.6%" />
 </div>
);

const SummaryCard = ({ title, value, subtitle, delta }) => (
 <div
  className="p-4 rounded-lg transform transition-transform duration-300 hover:scale-105"
  style={{
   background: 'linear-gradient(135deg, #fff, #fef3f5)',
   boxShadow: '0 4px 4px -2px #f7dee2',
   transition: 'all 0.3s ease-in-out',
  }}
  onMouseEnter={e => {
   e.currentTarget.style.boxShadow = '0 8px 16px -4px #f7dee2';
  }}
  onMouseLeave={e => {
   e.currentTarget.style.boxShadow = '0 4px 4px -2px #f7dee2';
  }}
 >
  <div className="text-gray-500 text-sm">{title}</div>
  <div className="text-xl font-bold">{value}</div>
  <div className="text-green-500 text-sm">+{delta}</div>
  <div className="text-xs text-gray-400">{subtitle}</div>
 </div>
);



const MostSoldItems = () => {
 const items = [
  { name: "Kurti", value: 80 },
  { name: "T-Shirts", value: 70 },
  { name: "Shoes", value: 60 },
  { name: "Hoodies", value: 40 },
  { name: "Others", value: 20 },
 ];

 return (
  <div className="flex justify-between">
  <div className="bg-white p-4 rounded-lg shadow mt-6 w-[60%] ">
   <h3 className="font-semibold mb-4">Most Sold Items</h3>
   {items.map((item, i) => (
    <div key={i} className="mb-2">
     <div className="flex justify-between">
      <span>{item.name}</span>
      <span>{item.value}%</span>
     </div>
     <div className="w-full bg-gray-200 rounded-full h-2">
      <div
       className="bg-[#D10024] h-2 rounded-full"
       style={{ width: `${item.value}%` }}
      ></div>
     </div>
    </div>
   ))}
  </div>
  <div>
   <img src="https://placehold.co/450x270" className="mt-6" alt="selling" />

  </div>
  </div>
 );
};

const LatestOrders = () => {
 const orders = [
  { name: "Galaxy S24 ultra", id: "#78729", date: "Sep 18,2023", customer: "Shashwanth Teja", status: "Delivered", amount: "$300.00" },
  { name: "Redmi Note 13", id: "#78730", date: "Sep 18,2023", customer: "Kishore Tagore", status: "Pending", amount: "$188.00" },
  { name: "Apple Watch", id: "#78731", date: "Sep 18,2023", customer: "Tirsha Kannan", status: "Canceled", amount: "$100.00" },
  { name: "Note Pad", id: "#78732", date: "Sep 18,2023", customer: "Ajith Kumar", status: "Delivered", amount: "$800.00" },
  { name: "Tripod", id: "#78733", date: "Sep 18,2023", customer: "John Mattew", status: "Delivered", amount: "$70.00" },
  { name: "Airpods", id: "#78734", date: "Sep 18,2023", customer: "Fahad Fasil", status: "Delivered", amount: "$50.00" },
 ];

 return (
  <div className="bg-white p-4 rounded-lg shadow mt-6">
   <h3 className="font-semibold mb-4">Latest Orders</h3>
   <table className="w-full text-sm">
    <thead>
     <tr className="text-left">
      <th>Products</th>
      <th>Order ID</th>
      <th>Date</th>
      <th>Customer</th>
      <th>Status</th>
      <th>Amount</th>
      <th>Action</th>
     </tr>
    </thead>
    <tbody>
     {orders.map((order, i) => (
      <tr key={i} className="border-t">
       <td>{order.name}</td>
       <td>{order.id}</td>
       <td>{order.date}</td>
       <td>{order.customer}</td>
       <td>
        <span className={`text-xs font-semibold ${
         order.status === "Delivered"
          ? "text-green-600"
          : order.status === "Pending"
          ? "text-yellow-500"
          : "text-red-500"
        }`}>
         {order.status}
        </span>
       </td>
       <td>{order.amount}</td>
       <td>
        <FaEllipsisV className="cursor-pointer" />
       </td>
      </tr>
     ))}
    </tbody>
   </table>
  </div>
 );
};

const Dashboard = () => (
 <div className="flex">
  <Sidebar />
  <main className="flex-1 bg-gray-50">
   <TopBar />
   <div className="p-6">
    <OfferBanner />
    <DashboardSummary />
    <MostSoldItems />
    <LatestOrders />
   </div>
  </main>
 </div>
);

export default Dashboard;