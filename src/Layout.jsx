import React from "react";
import { useLocation } from "react-router-dom";
import Footer from "./Component/Common/Footer";
import Header from "./Component/Common/Header";
import Newsletter from "./Component/Common/NewLetter";

const Layout = ({ children }) => {
  const location = useLocation();

  // Check if it's an admin route
  const isAdminRoute = location.pathname.startsWith("/admin");

  return (
    <div>
      {!isAdminRoute && <Header />}
      {children}
      {!isAdminRoute && <Footer />}
    </div>
  );
};

export default Layout;
