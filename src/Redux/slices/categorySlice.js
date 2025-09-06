import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthCookie } from "../cookies";
import { BASE_URL } from "../../apiConfig";

export const createCategory = createAsyncThunk(
  "/ecommerce/categories",
  async (formData, { getState, rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      
      if (!token) throw new Error("No token found — please log in again");
      const response = await axios.post(
        `${BASE_URL}/ecommerce/categories`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || { message: "Something went wrong" }
      );
    }
  }
);
export const fetchCategories = createAsyncThunk(
  "/categories/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
       const token = getAuthCookie();
      
      if (!token) throw new Error("No token found — please log in again");
      const res = await axios.get( `${BASE_URL}/ecommerce/categories`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const categorySlice = createSlice({
  name: "categories",
  initialState: {
    categories: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // create
      .addCase(createCategory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createCategory.fulfilled, (state, action) => {
        state.loading = false;
        state.categories.push(action.payload.category);
      })
      .addCase(createCategory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message;
      });
    //   fetch
    builder.addCase(fetchCategories.pending, (state) => {
      state.loading = true;
      state.error = null;
    });
    builder.addCase(fetchCategories.fulfilled, (state, action) => {
      state.loading = false;
      state.categories = action.payload;
    });
    builder.addCase(fetchCategories.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
  },
});

export default categorySlice.reducer;
