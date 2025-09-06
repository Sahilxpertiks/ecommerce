import React, { useState, useEffect, useRef } from "react";
import { LuUser } from "react-icons/lu";
import { NavLink } from "react-router-dom";
import {
  FaTachometerAlt,
  FaUsers,
  FaChartPie,
  FaCog,
  FaChevronDown,
  FaChevronUp,
  FaPlus,
  FaList,
  FaCloudUploadAlt,
  FaCartPlus,
  FaHatCowboySide,
} from "react-icons/fa";
import { GiReceiveMoney } from "react-icons/gi";
import {
  MdOutlineLocalShipping,
  MdOutlinePayment,
  MdPointOfSale,
} from "react-icons/md";
import { AiOutlineDeliveredProcedure } from "react-icons/ai";
import { BiLogoProductHunt } from "react-icons/bi";
import { AnimatePresence, motion } from "framer-motion";
import {
  RiAuctionFill,
  RiBloggerLine,
  RiCoupon3Fill,
  RiRefund2Fill,
} from "react-icons/ri";
import deliveryBoy from "../../../assets/admin/delivery-boy.png";
import { TbAffiliateFilled } from "react-icons/tb";
import { GoDotFill } from "react-icons/go";
import { PiDotFill } from "react-icons/pi";
import { VscActivateBreakpoints } from "react-icons/vsc";
import { LuSquareUser } from "react-icons/lu";
import { FaNoteSticky } from "react-icons/fa6";
import { HiShoppingCart } from "react-icons/hi2";
import { FiSearch } from "react-icons/fi";
import { CgWebsite } from "react-icons/cg";
import { FcDataConfiguration } from "react-icons/fc";
import { GrDocumentConfig } from "react-icons/gr";
const AdminSidebar = () => {
  const [openMenu, setOpenMenu] = useState(null); // "product", "order", or null
  const sidebarRef = useRef();

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (sidebarRef.current && !sidebarRef.current.contains(event.target)) {
        setOpenMenu(null);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const dropdownVariants = {
    hidden: { opacity: 0, height: 0 },
    visible: { opacity: 1, height: "auto" },
    exit: { opacity: 0, height: 0 },
  };

  const POSsystemLinks = [
    {
      to: "/admin/POS-System/POS-manager",
      label: "POS Manager",
    },
    {
      to: "/admin/POS-System/POS-configuration",
      label: "POS Configuration",
    },
  ];
  const couponLinks = [
    { to: "/admin/coupon/create", label: "Create Coupon" },
    { to: "/admin/coupon/coupon-list", label: "Coupon List" },
  ];
  const websiteSetupsLinks = [
    {
      to: "/admin/websiteSetups/select-homePage",
      label: "Select HomePage",
    },
    {
      to: "/admin/websiteSetups/homePage-settings",
      label: "HomePage Settings",
    },
    {
      to: "/admin/websiteSetups/authentication-layout-settings",
      label: "Authentication Layout & Settings",
    },
    {
      to: "/admin/websiteSetups/headers",
      label: "Header",
    },
    {
      to: "/admin/websiteSetups/footers",
      label: "Footer",
    },
    {
      to: "/admin/websiteSetups/pages",
      label: "Pages",
    },
    {
      to: "/admin/websiteSetups/appearence",
      label: "Appearence",
    },
  ];
  const setupConfigurationLinks = [
    {
      to: "/admin/setup-configuration/feature-activation",
      label: "Feture Activation",
    },
    {
      to: "/admin/setup-configuration/languages",
      label: "Languages",
    },
    {
      to: "/admin/setup-configuration/currency",
      label: "Currency",
    },
    {
      to: "/admin/setup-configuration/gst-tax",
      label: "GST & Tax",
    },
    {
      to: "/admin/setup-configuration/all-pick-up-points",
      label: "All Pick-up Points",
    },
  ];

  const productLinks = [
    {
      to: "/admin/products/create",
      label: "Create Product",
    },
    {
      to: "/admin/products/upload-list",
      label: "Upload List",
    },
    {
      to: "/admin/products/list",
      label: "List Manage",
    },
    {
      to: "/admin/products/digital-products",
      label: "Digital Product",
    },
    {
      to: "/admin/products/physical-product",
      label: "Physical Product",
    },
    {
      to: "/admin/products/bulk-import",
      label: "Bulk Import",
    },
    {
      to: "/admin/products/category",
      label: "Category",
    },
    {
      to: "/admin/products/brand",
      label: "Brand",
    },
    {
      to: "/admin/products/category-based-discount",
      label: "Category Based Discount",
    },
    {
      to: "/admin/products/attribute",
      label: "Attribute",
    },
    {
      to: "/admin/products/color",
      label: "Color",
    },
    {
      to: "/admin/products/warranties",
      label: "Warranties",
    },
    {
      to: "/admin/products/product-reviews",
      label: "Product Reviews",
    },
    {
      to: "/admin/products/size-chart",
      label: "Size Chart",
    },
    {
      to: "/admin/products/measurement-points",
      label: "Measurement Points",
    },
  ];
  const refundLinks = [
    {
      to: "/admin/refunds/request",
      label: "Refund Requests",
      icon: <GiReceiveMoney className="text-[#D10024]" />,
    },
    {
      to: "/admin/refunds/approved",
      label: "Approved Refunds",
      icon: <MdOutlineLocalShipping className="text-[#D10024]" />,
    },
    {
      to: "/admin/refunds/reject",
      label: "Reject Refunds",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
    {
      to: "/admin/refunds/configuration",
      label: "Refund Configuration",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
  ];

  const deliveryBoysLinks = [
    {
      to: "/admin/deliveryBoys/create",
      label: "Add Delivery Boy",
      icon: <MdOutlineLocalShipping className="text-[#D10024]" />,
    },
    {
      to: "/admin/deliveryBoys/all",
      label: "All Delivery Boy",
      icon: <GiReceiveMoney className="text-[#D10024]" />,
    },
    {
      to: "/admin/deliveryBoys/payment-histories",
      label: "Payment Histories",
      icon: <MdOutlineLocalShipping className="text-[#D10024]" />,
    },
    {
      to: "/admin/deliveryBoys/collected-histories",
      label: "Collected Histories",
      icon: <GiReceiveMoney className="text-[#D10024]" />,
    },
    {
      to: "/admin/deliveryBoys/cancel-request",
      label: "Cancel Request",
      icon: <MdOutlineLocalShipping className="text-[#D10024]" />,
    },
    {
      to: "/admin/deliveryBoys/configuration",
      label: "Configuration",
      icon: <GiReceiveMoney className="text-[#D10024]" />,
    },
  ];
  const orderLinks = [
    {
      to: "/admin/orders/sales-order",
      label: "Sales Orders",
      icon: <GiReceiveMoney className="text-[#D10024]" />,
    },
    {
      to: "/admin/orders/shippment",
      label: "Shipment",
      icon: <MdOutlineLocalShipping className="text-[#D10024]" />,
    },
    {
      to: "/admin/orders/delivered",
      label: "Delivered",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
    {
      to: "/admin/orders/product-queries",
      label: "Product Queries",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
    {
      to: "/admin/orders/product-reviews",
      label: "Product Reviews",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
  ];
  const customersLinks = [
    {
      to: "/admin/customers/customers-list",
      label: "Customers List",
    },
    {
      to: "/admin/customers/classified-product",
      label: "Classified Products",
    },
    {
      to: "/admin/customers/classified-packages",
      label: "Classified Packages",
    },
  ];
  const clubPointSystemLinks = [
    {
      to: "/admin/club-point-system/configurations",
      label: "Configurations",
    },
    {
      to: "/admin/club-point-system/set-product-point",
      label: "Set Product Points",
    },
    {
      to: "/admin/club-point-system/user-points",
      label: "Users Points ",
    },
  ];
  const staffLinks = [
    {
      to: "/admin/staff/all",
      label: "All Staffs",
    },
    {
      to: "/admin/staff/permissions",
      label: "Staff Permissions",
    },
  ];

  const notesLinks = [
    {
      to: "/admin/notes/add",
      label: "Add New Notes",
    },
    {
      to: "/admin/notes/list",
      label: "Note List",
    },
  ];
  const affiliateSystemLinks = [
    {
      to: "/admin/affiliate/register-form",
      label: "Affiliate Register Form",
      icon: <GiReceiveMoney className="text-[#D10024]" />,
    },
    {
      to: "/admin/affiliate/configurations",
      label: "Affiliate Configurations",
      icon: <MdOutlineLocalShipping className="text-[#D10024]" />,
    },
    {
      to: "/admin/affiliate/users",
      label: "Affiliate Users",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
    {
      to: "/admin/affiliate/referral-users",
      label: "Referral Users",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
    {
      to: "/admin/affiliate/withdraw-request",
      label: " Withdraw Requests",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
    {
      to: "/admin/affiliate/logs",
      label: " Affiliate Logs",
      icon: <AiOutlineDeliveredProcedure className="text-[#D10024]" />,
    },
  ];

  const auctionProductLinks = [
    {
      to: "/admin/auctionProduct/add-new-auction-Product",
      label: "Add New Auction Product",
    },
    {
      to: "/admin/auctionProduct/all-auctions-products",
      label: " All Auction Product",
    },
    {
      to: "/admin/auctionProduct/auctions-products-orders",
      label: "  Auction Products Orders",
    },
  ];

  const wholeSalesProductLinks = [
    {
      to: "/admin/wholeSaleProduct/add-new-wholesale-Product",
      label: "Add New wholesale Product",
    },
    {
      to: "/admin/wholeSaleProduct/all-wholesale-products",
      label: " All wholesale Product",
    },
    {
      to: "/admin/wholeSaleProduct/seller-wholesale-products",
      label: "  Seller wholesale Products",
    },
  ];
  const paymentLinks = [
    {
      to: "/admin/payment-gateways/payment-methods",
      label: "Payment Methods",
    },
    {
      to: "/admin/payment-gateways/cybersource-payment-gateways",
      label: "CyberSource Payment Gateway",
    },
    {
      to: "/admin/payment-gateways/asian-payment-gateways",
      label: "Asian Payment Gateways",
    },
    {
      to: "/admin/payment-gateways/manual-payment-method",
      label: "Manual Payment Method",
    },
    {
      to: "/admin/payment-gateways/offline-payment-orders",
      label: "Offline Payment Orders",
    },
    {
      to: "/admin/payment-gateways/offline-wallet",
      label: "Offline Wallet Recharge",
    },
    {
      to: "/admin/payment-gateways/offline-customer-package-payment",
      label: "Offline Customer Package Payment",
    },
    {
      to: "/admin/payment-gateways/offline-seller-package-payment",
      label: "Offline Seller Package Payment",
    },
  ];
  const blogLinks = [
    {
      to: "/admin/blog-system/all-blog-post",
      label: "All Posts",
    },
    {
      to: "/admin/blog-system/categories",
      label: " Categories",
    },
  ];
  const sections = [
    {
      key: "POS System",
      label: "POS System",
      icon: <MdPointOfSale className="text-[#D10024]" />,
      links: POSsystemLinks,
    },
    {
      key: "product",
      label: "Products",
      icon: <BiLogoProductHunt className="text-[#D10024]" />,
      links: productLinks,
    },
    {
      key: "order",
      label: "Orders",
      icon: <FaCartPlus className="text-[#D10024]" />,
      links: orderLinks,
    },
    {
      key: "deliveryBoys",
      label: "Delivery Boys",
      icon: <FaHatCowboySide className="text-[#D10024]" />,
      links: deliveryBoysLinks,
    },
    {
      key: "refund",
      label: "Refunds",
      icon: <RiRefund2Fill className="text-[#D10024]" />,
      links: refundLinks,
    },
    {
      key: "affiliateSystem",
      label: "Affiliate System",
      icon: <TbAffiliateFilled className="text-[#D10024]" />,
      links: affiliateSystemLinks,
    },
    {
      key: "customers",
      label: "Customers",
      icon: <FaUsers className="text-[#D10024]" />,
      links: customersLinks,
    },
    {
      key: "club point system",
      label: "Club Point System ",
      icon: <VscActivateBreakpoints className="text-[#D10024]" />,
      links: clubPointSystemLinks,
    },
    {
      key: "staff",
      label: "Staff",
      icon: <LuSquareUser className="text-[#D10024]" />,
      links: staffLinks,
    },
    {
      key: "notes",
      label: "Notes",
      icon: <FaNoteSticky className="text-[#D10024]" />,
      links: notesLinks,
    },
    {
      key: "auctionProduct",
      label: "Auction Product",
      icon: <RiAuctionFill className="text-[#D10024]" />,
      links: auctionProductLinks,
    },
    {
      key: "wholeSaleProduct",
      label: "WholeSale Products",
      icon: <HiShoppingCart className="text-[#D10024]" />,
      links: wholeSalesProductLinks,
    },
    {
      key: "Payment",
      label: "Payment Gateways",
      icon: <MdOutlinePayment className="text-[#D10024]" />,
      links: paymentLinks,
    },
    {
      key: "Blog System",
      label: "Blog System",
      icon: <RiBloggerLine className="text-[#D10024]" />,
      links: blogLinks,
    },
  ];
  const sectionsLast = [
    {
      key: "coupon",
      label: "Coupon",
      icon: <RiCoupon3Fill className="text-[#D10024]" />,
      links: couponLinks,
    },
    {
      key: "websitesetups",
      label: "Website setups",
      icon: <CgWebsite className="text-[#D10024]" />,
      links: websiteSetupsLinks,
    },
    {
      key: "setup & Configuration",
      label: "Setups Configuration",
      icon: <GrDocumentConfig className="text-[#D10024]" />,
      links: setupConfigurationLinks,
    },
  ];
  const handleSearch = (e) => {
    const value = e.target.value;
    // Call your menuSearch logic here
    console.log("Search value:", value);
  };
  return (
    <aside
      ref={sidebarRef}
      className="w-full bg-gray-50 min-h-screen  shadow-md"
    >
      <h1 className="text-4xl px-8 font-bold py-4">
        Electro <span className="text-[#D10024]">.</span>
      </h1>
      <div className="px-5 mb-3 relative">
        <input
          type="text"
          name=""
          id="menu-search"
          placeholder="Search in menu"
          onKeyUp={handleSearch}
          className="form-control bg-transparent rounded-md text-white text-sm py-1.5 px-3 w-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-[#D10024]"
        />
        <span className="absolute top-2 right-8 text-gray-400">
          <FiSearch size={16} />
        </span>
      </div>
      <nav className="space-y-2">
        {/* Dashboard */}
        <NavLink
          to="/admin/dashboard"
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-1  transition-all group ${
              isActive ? "bg-[#f7dee2]" : "hover:bg-[#fcebed]"
            }`
          }
        >
          <FaTachometerAlt className="text-[#D10024]" />
          <span className="text-sm group-hover:text-[#D10024]">Dashboard</span>
        </NavLink>
        <NavLink
          to="/admin/user-list"
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-1 rounded-lg transition-all group ${
              isActive ? "bg-[#f7dee2]" : "hover:bg-[#fcebed]"
            }`
          }
        >
          <LuUser className="text-[#D10024]" />
          <span className="text-sm group-hover:text-[#D10024]">User List</span>
        </NavLink>

        {/* Drop Down  */}
        {sections.map(({ key, label, icon, links }) => (
          <div key={key} className="mb-2">
            <button
              onClick={() => setOpenMenu(openMenu === key ? null : key)}
              className="flex items-center justify-between w-full gap-3 px-6 py-1 rounded-lg hover:bg-[#fcebed] transition-all"
            >
              <div className="flex items-center gap-3">
                {icon}
                <span className="text-sm">{label}</span>
              </div>
              {openMenu === key ? (
                <FaChevronUp size={12} />
              ) : (
                <FaChevronDown size={12} />
              )}
            </button>

            <AnimatePresence>
              {openMenu === key && (
                <motion.div
                  className="ml-4 mt-1 space-y-1 overflow-hidden"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={dropdownVariants}
                  transition={{ duration: 0.3 }}
                >
                  {links.map(({ to, label, icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      className={({ isActive }) =>
                        `flex items-center gap-2 px-4 py-1 text-[12px] rounded-md transition-colors ${
                          isActive
                            ? "bg-[#f7dee2] text-[#D10024]"
                            : "hover:bg-[#fcebed]"
                        }`
                      }
                    >
                      <span>
                        <PiDotFill size={18} color="#D10024" />
                      </span>
                      {label}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* Transactions */}
        <NavLink
          to="/admin/transactions"
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-1 rounded-lg transition-all group ${
              isActive ? "bg-[#f7dee2]" : "hover:bg-[#fcebed]"
            }`
          }
        >
          <FaChartPie className="text-[#D10024]" />
          <span className="text-sm group-hover:text-[#D10024]">
            Transactions
          </span>
        </NavLink>

        {/* Coupon Dropdown */}

        {sectionsLast.map(({ key, label, icon, links }) => (
          <div key={key} className="mb-2">
            <button
              onClick={() => setOpenMenu(openMenu === key ? null : key)}
              className="flex items-center justify-between w-full gap-3 px-6 py-1 rounded-lg hover:bg-[#fcebed] transition-all"
            >
              <div className="flex items-center gap-3">
                {icon}
                <span className="text-sm">{label}</span>
              </div>
              {openMenu === key ? (
                <FaChevronUp size={12} />
              ) : (
                <FaChevronDown size={12} />
              )}
            </button>

            <AnimatePresence>
              {openMenu === key && (
                <motion.div
                  className="ml-4 mt-1 space-y-1 overflow-hidden"
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  variants={dropdownVariants}
                  transition={{ duration: 0.3 }}
                >
                  {links.map(({ to, label, icon }) => (
                    <NavLink
                      key={to}
                      to={to}
                      className={({ isActive }) =>
                        `flex items-center gap-2 px-4 py-1 text-[12px] rounded-md transition-colors ${
                          isActive
                            ? "bg-[#f7dee2] text-[#D10024]"
                            : "hover:bg-[#fcebed]"
                        }`
                      }
                    >
                      <span>
                        <PiDotFill size={18} color="#D10024" />
                      </span>
                      {label}
                    </NavLink>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}

        {/* Settings */}
        <NavLink
          to="/admin/settings"
          className={({ isActive }) =>
            `flex items-center gap-3 px-6 py-1 rounded-lg transition-all group ${
              isActive ? "bg-[#f7dee2]" : "hover:bg-[#fcebed]"
            }`
          }
        >
          <FaCog className="text-[#D10024]" />
          <span className="text-sm group-hover:text-[#D10024]">Settings</span>
        </NavLink>
      </nav>
    </aside>
  );
};

export default AdminSidebar;
