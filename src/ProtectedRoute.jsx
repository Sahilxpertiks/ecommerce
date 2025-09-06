// import React from 'react';
// import { Navigate, Outlet } from 'react-router-dom';
// import { useIsAuthenticated } from 'react-auth-kit';

// const ProtectedRoute = () => {
//   const isAuthenticated = useIsAuthenticated();

//   return isAuthenticated() ? <Outlet /> : <Navigate to="/signin" />;
// };

// export default ProtectedRoute;




import React, { useEffect } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';

const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    // If not authenticated, redirect to login
    if (!isAuthenticated) {
      navigate('/auth/login');
    }
  }, [isAuthenticated, navigate]);

  if (!isAuthenticated) {
    return <Navigate to="/auth/login" />;
  }

  return children;
};

export default ProtectedRoute;
