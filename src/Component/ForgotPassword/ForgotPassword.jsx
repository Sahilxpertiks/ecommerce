import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { MdLock } from "react-icons/md";
import { useDispatch } from "react-redux";
import { NavLink, useNavigate } from "react-router-dom";
import { forgotPassword, resetPassword } from "../../Redux/slices/authSlice";

const ForgotPassword = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [step, setStep] = useState(1); // 1: Login, 2: OTP, 3: New Password
  const [formData, setFormData] = useState({
    email: "",
    otp: "",
    newPassword: "",
    confirmPassword: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (step === 1) {
    
      dispatch(
        forgotPassword({
          email: formData.email,
        })
      )
      .then(() => {
        setStep(2);
      });
    } else if (step === 2) {
      console.log("OTP Submitted:", formData.otp);
      dispatch(
        resetPassword({
          email: formData.email,
          code: formData.otp,
          newPassword: formData.newPassword,
        })
      )
      .unwrap()
      .then(()=> {
        navigate("/signin");
      })
    } 
  };

  return (
    <div className=" py-8 flex items-center justify-center bg-gray-100 p-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-6xl bg-white rounded-2xl lg:rounded-bl-[30%] flex flex-col lg:flex-row overflow-hidden shadow-lg"
      >
        {/* Left side */}
        <div className="bg-black text-white flex flex-col justify-center items-center p-8 lg:w-1/2 w-full rounded-t-2xl lg:rounded-tl-2xl lg:rounded-bl-[30%] lg:rounded-tr-[30%]">
          <div className="text-center">
            <p className="text-3xl lg:text-4xl font-extrabold">
              Hello, Welcome!
            </p>
            <p className="text-sm mt-2">Don&apos;t have an account?</p>
            <NavLink
              to="/signin"
              className="mt-4 inline-block w-40  p-3 rounded-lg bg-[#D10024] text-white font-bold text-lg text-center"
            >
              Sign in
            </NavLink>
          </div>
        </div>

        {/* Right side - Multi-step */}
        <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-6 lg:p-10">
          <div className="w-full max-w-md text-center">
            <h1 className="text-3xl font-bold text-black opacity-70 mb-6">
              {step === 1 && "Forgot Password"}
              {step === 2 && "Reset Password"}
              {/* {step === 3 && "Reset Password"} */}
            </h1>

            {step === 1 && (
              <>
                <div className=" mb-4">
                  <input
                    type="text"
                    name="email"
                    placeholder="Enter valid email "
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full py-3 pl-5 pr-12 bg-gray-100 rounded-lg text-base focus:outline-none"
                  />
                </div>
              </>
            )}

            {step === 2 && (
              <>
                <div className="mb-4">
                  <input
                    type="text"
                    name="email"
                    placeholder="Enter email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full py-3 px-5 bg-gray-100 rounded-lg text-base focus:outline-none"
                  />
                </div>
                <div className="mb-4">
                  <input
                    type="text"
                    name="otp"
                    placeholder="Enter OTP"
                    value={formData.otp}
                    onChange={handleChange}
                    className="w-full py-3 px-5 bg-gray-100 rounded-lg text-base focus:outline-none"
                  />
                </div>

                <div className="mb-4">
                  <input
                    type="password"
                    name="newPassword"
                    placeholder="New Password"
                    value={formData.newPassword}
                    onChange={handleChange}
                    className="w-full py-3 px-5 bg-gray-100 rounded-lg text-base focus:outline-none"
                  />
                </div>
              </>
            )}

            

            <button
              type="submit"
              className="bg-[#D10024] w-full h-12 rounded-lg text-white font-bold text-base"
            >
              {step === 1 && "Submit"}
              {step === 2 && "Reset"}
              {/* {step === 3 && "Set New Password"} */}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default ForgotPassword;
