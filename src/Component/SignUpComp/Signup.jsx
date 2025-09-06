import { useGoogleLogin } from "@react-oauth/google";

import React, { useState } from "react";
import { FaGoogle, FaFacebookF, FaGithub, FaLinkedinIn } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import { auth } from "../Firebase/Firebase";
import {
  FacebookAuthProvider,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import axios from "axios";
import { resendOTP, signUp, verifyOtp } from "../../api/Auth";
import { useDispatch } from "react-redux";
import { registerUser, verifyEmail } from "../../Redux/slices/authSlice";

const Signup = () => {
  const dispatch = useDispatch();

  const [formData, setFormData] = useState({
    userName: "",
    email: "",
    phone: "",
    password: "",
    otp: "",
  });
  const navigate = useNavigate();
  const [otpSent, setOtpSent] = useState(false);
  const [resendTimer, setResendTimer] = useState(0);

  // Timer countdown effect for resend OTP cooldown
  React.useEffect(() => {
    let interval = null;
    if (resendTimer > 0) {
      interval = setInterval(() => setResendTimer((prev) => prev - 1), 1000);
    } else {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.userName ||
      !formData.email ||
      !formData.phone ||
      !formData.password
    ) {
      alert("Please fill all fields");
      return;
    }

    dispatch(
      registerUser({
        name: formData.userName,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
      })
    )
      .unwrap()
      .then((res) => {
        console.log(" Signup response:", res);
        setOtpSent(true);
        setResendTimer(30);
      })
      .catch((error) => {
        console.error("Signup error:", error);
        alert(error.message || "Signup failed");
      });
  };

  const handleSubmitOtp = (e) => {
    e.preventDefault();

    if (!formData.otp) {
      alert("Please Enter OTP");
      return;
    }

    dispatch(
      verifyEmail({
        email: formData.email,
        code: formData.otp,
      })
    )
      .unwrap()
      .then((res) => {
        console.log(" Verify email response:", res);
        navigate("/signin");
        setFormData({
          userName: "",
          email: "",
          phone: "",
          password: "",
          otp: "",
        });
        setOtpSent(false);
        setResendTimer(0);
      })
      .catch((error) => {
        console.error("Verify email error:", error);
        alert(error.message || "Verify email failed");
      });
  };

  const handleChangeNumber = () => {
    setOtpSent(false);
    setFormData((prev) => ({ ...prev, otp: "" }));
    setResendTimer(0);
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) {
      return; // still cooling down
    }
    dispatch(
      RequestNewCode({
        email: formData.email,
      })
    ).then(() => {
      alert(`OTP resent to ${formData.email}`);
      setResendTimer(30);
    });
  };

  // social Login

  const googleLogin = useGoogleLogin({
    onSuccess: async (tokenResponse) => {
      const res = await axios.get(
        "https://www.googleapis.com/oauth2/v3/userinfo",
        {
          headers: { Authorization: `Bearer ${tokenResponse.access_token}` },
        }
      );
      console.log("Google user info:", res.data);
      navigate("/admin/dashboard");
      alert(`Welcome, ${res.data.name}`);
    },
    onError: () => alert("Google login failed"),
  });

  const handleFacebookLogin = async () => {
    const provider = new FacebookAuthProvider();
    console.log(auth, provider, "provider");
    try {
      console.log(auth, provider, "provider");
      const result = await signInWithPopup(auth, provider);
      const user = result;
      console.log(result, "result");
      navigate("/admin/dashboard");
      alert(`Welcome, ${user.displayName}`);

      // You can also send this user data to your backend
    } catch (error) {
      navigate("/admin/dashboard");
      alert(`Welcome, ${user.displayName}`);
      console.error("Facebook login error:", error);
    }
  };

  const socialProviders = [
    { name: "Google", icon: FaGoogle, onClick: googleLogin },
    { name: "Facebook", icon: FaFacebookF, onClick: handleFacebookLogin },
    // { name: "GitHub", icon: FaGithub, onClick: githubLogin },
    // { name: "LinkedIn", icon: FaLinkedinIn, onClick: linkedinLogin },
  ];
  return (
    <div className="min-h-screen flex items-center justify-center px-4 py-8 bg-gray-100">
      <form
        onSubmit={otpSent ? handleSubmitOtp : handleSubmit}
        className="w-full max-w-6xl bg-white rounded-2xl lg:rounded-bl-[30%] shadow-md flex flex-col lg:flex-row overflow-hidden"
      >
        {/* Left Side */}
        <div className="bg-black text-white flex flex-col justify-center items-center p-8 lg:w-1/2 w-full rounded-t-2xl lg:rounded-tl-2xl lg:rounded-bl-[30%] lg:rounded-tr-[30%]">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold mb-2">Welcome Back!</h2>
            <p className="text-sm mb-4">Already have an account?</p>
            <NavLink
              to="/signin"
              className="mt-4 inline-block w-40 p-3 rounded-lg bg-[#D10024] text-white font-bold text-lg text-center"
            >
              Sign in
            </NavLink>
          </div>
        </div>

        {/* Right Side */}
        <div className="w-full lg:w-1/2 p-6 sm:p-10 flex flex-col justify-center relative">
          <h1 className="text-2xl sm:text-3xl font-bold text-center text-black opacity-70 mb-6">
            {otpSent ? "Verify OTP" : "Sign Up"}
          </h1>

          <div className="space-y-4 relative">
            <div className="relative">
              <input
                type="text"
                name="userName"
                value={formData.userName}
                onChange={handleChange}
                placeholder="Enter username"
                className="w-full mb-6 py-3 pl-5 pr-32 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
                disabled={otpSent}
                required
              />
              <input
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter Email"
                className="w-full mb-6 py-3 pl-5 pr-32 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
                disabled={otpSent}
                required
              />
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="Enter Phone"
                className="w-full mb-6 py-3 pl-5 pr-32 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
                disabled={otpSent}
                required
              />
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter Password"
                className="w-full mb-6 py-3 pl-5 pr-32 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
                disabled={otpSent}
                required
              />
              {otpSent && (
                <button
                  type="button"
                  onClick={handleChangeNumber}
                  className="absolute right-2 -top-4 transform -translate-y-1/2 text-red-500 hover:underline  px-3 py-1 rounded-lg text-sm "
                >
                  Change Number
                </button>
              )}
            </div>

            {otpSent && (
              <>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm text-gray-600">
                    Enter OTP sent to your phone
                  </span>
                  <button
                    type="button"
                    disabled={resendTimer > 0}
                    onClick={handleResendOtp}
                    className={`text-sm ${
                      resendTimer > 0
                        ? "text-gray-400 cursor-not-allowed"
                        : "text-red-500 hover:underline"
                    }`}
                  >
                    {resendTimer > 0
                      ? `Resend OTP in ${resendTimer}s`
                      : "Resend OTP"}
                  </button>
                </div>
                <input
                  type="text"
                  name="otp"
                  value={formData.otp}
                  onChange={handleChange}
                  placeholder="Enter OTP"
                  className="w-full py-3 pl-5 pr-5 bg-[#efefef] rounded-lg border-none text-[16px] focus:outline-none"
                  required
                />
              </>
            )}

            <div className="text-sm">
              By continuing, you agree to Electro{" "}
              <NavLink className="text-red-500" target="_blank" to="/">
                Terms of Use
              </NavLink>{" "}
              and{" "}
              <NavLink className="text-red-500" target="_blank" to="/">
                Privacy Policy
              </NavLink>
              .
            </div>

            <button
              type="submit"
              className="bg-[#D10024] w-full py-3 rounded-lg text-white font-bold text-lg"
            >
              {otpSent ? "Verify & Signup" : "Submit"}
            </button>
          </div>

          {!otpSent && (
            <>
              <p className="text-center mt-6">
                or sign up with social platforms
              </p>
              <div className="flex justify-center space-x-4 mt-4">
                {socialProviders.map(({ name, icon: Icon, onClick }, idx) => (
                  <button
                    key={idx}
                    onClick={onClick}
                    className="flex items-center justify-center border-2 border-gray-300 rounded-lg w-12 h-12 text-xl text-gray-700 hover:border-[#D10024]"
                    aria-label={`${name} login`}
                  >
                    <Icon />
                  </button>
                ))}
              </div>
              <NavLink to="http://localhost:6000/auth/google">Google</NavLink>
            </>
          )}
        </div>
      </form>
    </div>
  );
};

export default Signup;
