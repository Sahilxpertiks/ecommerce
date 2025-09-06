import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthCookie, removeAuthCookie, setAuthCookie } from "../cookies";
export const URL = "http://localhost:3000";
console.log("URl", URL);

// register User
export const registerUser = createAsyncThunk(
  "auth/user/register",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/user/register`,
        {
          name: credentials.name,
          email: credentials.email,
          phone: credentials.phone,
          password: credentials.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Signup failed" }
      );
    }
  }
);

// verify Email
export const verifyEmail = createAsyncThunk(
  "auth/user/verify-email",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/user/verify-email`,
        JSON.stringify({
          email: credentials.email,
          code: credentials.code,
        }),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Signup failed" }
      );
    }
  }
);

// resend Otp
export const RequestNewCode = createAsyncThunk(
  "auth/request-new-code",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/request-new-code`,
        JSON.stringify({
          email: credentials.email,
        }),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Request New Code failed" }
      );
    }
  }
);

// Login User
export const loginUser = createAsyncThunk(
  "auth/request-new-code",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/user/login`,
        JSON.stringify({
          email: credentials.email,
          password: credentials.password,
        }),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "loginUsere failed" }
      );
    }
  }
);

// Forgot Password
export const forgotPassword = createAsyncThunk(
  "auth/request-new-code",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/forgot-password`,
        JSON.stringify({
          email: credentials.email,
        }),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "forgot Password  failed " }
      );
    }
  }
);

//reset Password
export const resetPassword = createAsyncThunk(
  "auth/reset-password",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/reset-password`,
        JSON.stringify({
          email: credentials.email,
          code: credentials.code,
          newPassword: credentials.newPassword,
        }),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "forgot Password  failed " }
      );
    }
  }
);

// fetch User Profile
export const fetchUserProfile = createAsyncThunk(
  "user/profile",
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      console.log(token);
      if (!token) {
        throw new Error("No token found");
      }
      const response = await axios.get(`${URL}/user/profile`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "fetch user Profile failed" }
      );
    }
  }
);

// register Admin
export const registerAdmin = createAsyncThunk(
  "/auth/admin/register",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/admin/register`,
        {
          name: credentials.name,
          email: credentials.email,
          phone: credentials.phone,
          password: credentials.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      console.log(" Admin Register Response:", response.data);
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Admin Register failed" }
      );
    }
  }
);

// verify Admin Email
export const verifyAdminEmail = createAsyncThunk(
  "/auth/admin/verify-email",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/admin/verify-email`,
        JSON.stringify({
          email: credentials.email,
          code: credentials.code,
        }),
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Admin verify email failed" }
      );
    }
  }
);

// Admin Login
export const loginAdmin = createAsyncThunk(
  "/auth/admin/login",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await axios.post(
        `${URL}/auth/admin/login`,
        {
          email: credentials.email,
          password: credentials.password,
        },
        {
          headers: {
            "Content-Type": "application/json",
          },
        }
      );

      // Save token if returned
      if (response.data?.token) {
        document.cookie = `authToken=${response.data.token}; path=/`;
      }

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: " Admin login failed" }
      );
    }
  }
);

const initialState = {
  user: null,
  admin: null,
  token: null,
  isAuthenticated: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    logout: (state) => {
      state.user = null;
      state.token = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.user;
        state.token = action.payload.data.accessToken;
        setAuthCookie(action.payload.data.accessToken);
        state.isAuthenticated = true;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
        state.isAuthenticated = false;
      })
      //fetch User profile
      .addCase(fetchUserProfile.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserProfile.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload.data;
      })
      .addCase(fetchUserProfile.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      })
      //admin Login
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.isAuthenticated = false;
      })
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.admin = action.payload.admin;
        state.token = action.payload.data.accessToken;
        setAuthCookie(action.payload.data.accessToken);
        state.isAuthenticated = true;
      })
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
        state.isAuthenticated = false;
      });
  },
});

export const { logout } = authSlice.actions;
export default authSlice.reducer;
