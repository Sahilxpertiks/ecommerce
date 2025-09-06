import React, { useEffect } from "react";
import { useSelector, useDispatch } from "react-redux";
import { hideToast } from "../Redux/slices/uiSlice";

const Toast = () => {
  const toast = useSelector((state) => state.ui.toast);
  const dispatch = useDispatch();

  useEffect(() => {
    if (toast) {
      const timer = setTimeout(() => dispatch(hideToast()), 3000);
      return () => clearTimeout(timer);
    }
  }, [toast, dispatch]);

  if (!toast) return null;

  const bgColor =
    toast.type === "success"
      ? "bg-green-500"
      : toast.type === "error"
      ? "bg-red-500"
      : "bg-gray-600";

  return (
    <div className="fixed top-8 right-10 z-50">
      <div className={`${bgColor} text-white px-4 py-3 rounded-md shadow-lg`}>
        {toast.message}
      </div>
    </div>
  );
};

export default Toast;
