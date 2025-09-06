import React, { useState } from "react";
import { FaUser } from "react-icons/fa";
import { MdLock } from "react-icons/md";
import { NavLink, useNavigate } from "react-router-dom";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import { useDispatch } from "react-redux";
import { loginAdmin } from "../../../Redux/slices/authSlice";

const AdminLogin = () => {
  const dispatch = useDispatch();
  const signIn = useSignIn();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   console.log("Submitted Data:", formData);

  //   try {
  //     // dispatch thunk and wait for result
  //     const result = await dispatch(
  //       loginAdmin({ email: formData.email, password: formData.password })
  //     ).unwrap();

  //     console.log("Login success:", result);

  //     navigate("/admin/dashboard");
  //   } catch (err) {
  //     console.error("Login failed:", err);
  //     alert(err.message || "Invalid credentials. Please try again.");
  //   }
  // };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const result = await dispatch(
        loginAdmin({ email: formData.email, password: formData.password })
      ).unwrap();

      console.log("Login success:", result);

      // Store token using react-auth-kit
      if (
        signIn({
          token: result.token, // backend JWT token
          expiresIn: 3600, // expiry in seconds
          tokenType: "Bearer",
          authState: { email: formData.email }, // optional user data
        })
      ) {
        navigate("/admin/dashboard");
      } else {
        alert("Sign-in failed");
      }
    } catch (err) {
      console.error("Login failed:", err);
      alert(err.message || "Invalid credentials. Please try again.");
    }
  };
  return (
    <div className="w-full h-screen   flex items-center justify-center bg-gray-100 p-4">
      <form
        id="Login"
        onSubmit={handleSubmit}
        className=" w-full max-w-6xl bg-white rounded-2xl lg:rounded-bl-[30%]  flex flex-col lg:flex-row overflow-hidden shadow-lg"
      >
        {/* Left side */}
        <div className="bg-black text-white flex flex-col justify-center items-center p-8 lg:w-1/2 w-full rounded-t-2xl lg:rounded-tl-2xl lg:rounded-bl-[30%] lg:rounded-tr-[30%]">
          <div className="text-center">
            <p className="text-3xl lg:text-4xl font-extrabold my-4 ">Hello</p>
            <p className="text-3xl lg:text-4xl font-extrabold">
              {" "}
              Welcome Admin !
            </p>
          </div>
        </div>

        {/* Right side */}
        <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-6 lg:p-10">
          <div className="w-full max-w-md text-center">
            <h1 className="text-3xl font-bold text-black opacity-70 mb-6">
              Sign in{" "}
            </h1>

            <div className="relative mb-4">
              <input
                type="text"
                name="email"
                placeholder="Enter email "
                value={formData.email}
                onChange={handleChange}
                className="w-full py-3 pl-5 pr-12 bg-gray-100 rounded-lg text-base focus:outline-none"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                <FaUser size={20} />
              </span>
            </div>

            <div className="relative mb-4">
              <input
                type="password"
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full py-3 pl-5 pr-12 bg-gray-100 rounded-lg text-base focus:outline-none"
              />
              <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                <MdLock size={20} />
              </span>
            </div>

            <NavLink
              to="/forgot-password"
              className="text-black text-sm hover:underline block mb-5"
            >
              Forgot Password?
            </NavLink>

            <button
              type="submit"
              className="bg-[#D10024] w-full h-12 rounded-lg text-white font-bold text-base"
            >
              Submit
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default AdminLogin;
