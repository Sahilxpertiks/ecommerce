import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthCookie } from "../cookies";
import { BASE_URL } from "../../apiConfig";

export const createColor = createAsyncThunk(
  "colors/createColor",
  async (colorData, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");

      const response = await axios.post(
        `${BASE_URL}/ecommerce/admin/colors`,
        colorData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);
export const getColors = createAsyncThunk(
  "colors/getColors",
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");

      const response = await axios.get(`${BASE_URL}/ecommerce/admin/colors`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (err) {
      return rejectWithValue(err.response.data);
    }
  }
);

export const updateColor = createAsyncThunk(
  "colors/updateColor",
  async ({ id, name, colorCode }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");
      const response = await axios.put(
        `${BASE_URL}/ecommerce/admin/colors/${id}`,
        { name, colorCode },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return response.data.color;
    } catch (err) {
      return rejectWithValue(err.response?.data || "Failed to update color");
    }
  }
);

export const deleteColor = createAsyncThunk(
  "colors/deleteColor",
  async (id, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");
      await axios.delete(`${BASE_URL}/ecommerce/admin/colors/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return id;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Failed to delete color");
    }
  }
);
const colorSlice = createSlice({
  name: "colors",
  initialState: {
    colors: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createColor.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createColor.fulfilled, (state, action) => {
        state.loading = false;

        state.colors.push(action.payload.color || action.payload);
      })
      .addCase(createColor.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload.message || "Failed to create color";
      });
    // fetch
    builder
      .addCase(getColors.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getColors.fulfilled, (state, action) => {
        state.loading = false;
        state.colors = action.payload.colors;
      })
      .addCase(getColors.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to fetch colors";
      });
    // edit
    builder.addCase(updateColor.fulfilled, (state, action) => {
      const index = state.colors.findIndex((c) => c.id === action.payload.id);
      if (index !== -1) {
        state.colors[index] = action.payload;
      }
    });

    builder
      // DELETE
      .addCase(deleteColor.fulfilled, (state, action) => {
        state.colors = state.colors.filter(
          (color) => color.id !== action.payload
        );
      })
      .addCase(deleteColor.rejected, (state, action) => {
        state.error = action.payload.colors;
      });
  },
});

export default colorSlice.reducer;
