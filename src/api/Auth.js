import axios from "axios";
import { URL } from "../config.js";

export const signUp = async (data) => {
  try {
    const response = await axios.post(`${URL}/auth/user/register`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log("✅ SignUp API response:", response.data);
    return response;
  } catch (error) {
    console.error(
      "🚨 Error in sign up:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const verifyOtp = async (data) => {
  try {
    const response = await axios.post(`${URL}/auth/user/verify-email`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log("✅ Verify OTP API response:", response.data);
    return response; // just return the payload
  } catch (error) {
    console.error(
      "🚨 Error verifying OTP:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const resendOTP = async (data) => {
  try {
    const response = await axios.post(`${URL}/auth/request-new-code`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log("✅ Rsend OTP API response:", response.data);
    return response;
  } catch (error) {
    console.error(
      "🚨 Error in Rsend OTP:",
      error.response?.data || error.message
    );
    throw error;
  }
};

export const signin = async (data) => {
  try {
    const response = await axios.post(`${URL}/auth/user/login`, data, {
      headers: {
        "Content-Type": "application/json",
      },
    });
    console.log("✅ Signin API response:", response.data);
    return response;
  } catch (error) {
    console.error(
      "🚨 Error in sign in:",
      error.response?.data || error.message
    );
    throw error;
  }
};
