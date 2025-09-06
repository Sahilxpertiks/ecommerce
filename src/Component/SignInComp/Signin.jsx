import React, { useState, useRef, useEffect } from "react";
import { FaUser } from "react-icons/fa";
import { NavLink, useNavigate } from "react-router-dom";
import useSignIn from "react-auth-kit/hooks/useSignIn";
import { signin } from "../../api/Auth";
import { useDispatch } from "react-redux";
import { fetchUserProfile, loginUser } from "../../Redux/slices/authSlice";

const Signin = () => {
  const dispatch = useDispatch();
  const signIn = useSignIn();
  const navigate = useNavigate();
  const [timer, setTimer] = useState(30);

  const [step, setStep] = useState(1);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [otp, setOtp] = useState(new Array(6).fill(""));
  const inputsRef = useRef([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleOtpChange = (element, index) => {
    if (/^[0-9]?$/.test(element.value)) {
      const newOtp = [...otp];
      newOtp[index] = element.value;
      setOtp(newOtp);
      if (element.value && index < 5) {
        inputsRef.current[index + 1].focus();
      }
    }
  };

  const handleOtpKeyDown = (e, index) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      inputsRef.current[index - 1].focus();
    }
  };

  // Resend OTP simulation
  const handleResendOtp = () => {
    alert(`OTP resent to ${formData.email}`);
    setOtp(new Array(6).fill(""));
    inputsRef.current[0].focus();
    // Call your API to resend OTP here
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!formData.email) {
      alert("Please enter your email");
      return;
    }
    dispatch(loginUser({ email: formData.email, password: formData.password }))
      .then(() => {
        alert("Sign-in successful!");
        navigate("/");
      })
      .then(() => {
        dispatch(fetchUserProfile());
      })
      .catch((err) => {
        console.error("Sign-in error:", err);
        alert(
          "Sign-in failed: " + (err.response?.data?.message || err.message)
        );
      });
  };

  useEffect(() => {
    let interval = null;

    if (step === 2 && timer > 0) {
      interval = setInterval(() => {
        setTimer((prev) => prev - 1);
      }, 1000);
    }

    if (timer === 0 && interval) {
      clearInterval(interval);
    }

    return () => clearInterval(interval);
  }, [timer, step]);
  return (
    <div className="py-8 flex items-center justify-center bg-gray-100 p-4">
      <form
        id="Login"
        onSubmit={handleSubmit}
        className="w-full max-w-6xl  bg-white rounded-2xl lg:rounded-bl-[30%] flex flex-col lg:flex-row overflow-hidden shadow-lg"
      >
        {/* Left side */}
        <div className="bg-black text-white flex flex-col justify-center items-center p-8 lg:w-1/2 w-full rounded-t-2xl lg:rounded-tl-2xl lg:rounded-bl-[30%] lg:rounded-tr-[30%]">
          <div className="text-center">
            <p className="text-3xl lg:text-4xl font-extrabold">
              Hello, Welcome!
            </p>
            <p className="text-sm mt-2">Don&apos;t have an account?</p>
            <NavLink
              to="/signup"
              className="mt-4 inline-block w-40 h-12 p-3 rounded-lg bg-[#D10024] text-white font-bold text-lg text-center"
            >
              Sign up
            </NavLink>
          </div>
        </div>

        {/* Right side */}
        <div className="flex flex-col justify-center items-center w-full lg:w-1/2 p-6 lg:p-10 relative">
          <div className="w-full max-w-md text-center">
            <h1 className="text-3xl font-bold text-black opacity-70 mb-6">
              {step === 1 ? "Sign in" : "Enter OTP"}
            </h1>

            {step === 2 && (
              <div className="absolute top-6 right-6 flex space-x-6 text-sm text-red-500 font-semibold cursor-pointer">
                <span
                  onClick={() => {
                    setStep(1);
                    setOtp(new Array(6).fill(""));
                  }}
                  className="hover:underline"
                >
                  Change Phone Number
                </span>
                <span
                  onClick={() => {
                    if (timer === 0) handleResendOtp();
                  }}
                  className={`hover:underline ${
                    timer > 0
                      ? "text-gray-400 cursor-not-allowed"
                      : "text-red-500 cursor-pointer"
                  }`}
                >
                  {timer > 0 ? `Resend OTP in ${timer}s` : "Resend OTP"}
                </span>
              </div>
            )}

            {step === 1 && (
              <>
                <div className="relative mb-4">
                  <input
                    type="text"
                    name="email"
                    placeholder=" Enter Email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full py-3 pl-5 pr-12 mb-4 bg-gray-100 rounded-lg text-base focus:outline-none"
                    required
                  />
                  {/* <span className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-500">
                    <FaUser size={20} />
                  </span> */}

                  <input
                    type="password"
                    name="password"
                    placeholder="Enter Password"
                    value={formData.password}
                    onChange={handleChange}
                    className="w-full py-3 pl-5 pr-12 bg-gray-100 rounded-lg text-base focus:outline-none"
                    required
                  />
                </div>

                <NavLink
                  to="/forgot-password"
                  className="text-black text-sm hover:underline block mb-5"
                >
                  Forgot Password?
                </NavLink>
              </>
            )}

            {/* {step === 2 && (
              <div className="flex justify-center space-x-2 mb-5">
                {otp.map((data, index) => (
                  <input
                    key={index}
                    type="text"
                    maxLength={1}
                    className="w-10 h-12 text-center border border-gray-400 rounded"
                    value={data}
                    onChange={(e) => handleOtpChange(e.target, index)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    ref={(el) => (inputsRef.current[index] = el)}
                    autoFocus={index === 0}
                  />
                ))}
              </div>
            )} */}

            <button
              type="submit"
              className="bg-[#D10024] w-full h-12 rounded-lg text-white font-bold text-base"
            >
              Submit
              {/* {step === 1 ? "Submit" : "Verify OTP"} */}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Signin;
