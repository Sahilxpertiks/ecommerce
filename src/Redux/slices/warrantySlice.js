import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { BASE_URL } from "../../apiConfig";
import { getAuthCookie } from "../cookies";
import axios from "axios";

export const createWarranty = createAsyncThunk(
  "warranties/createWarranty",
  async ({ warrantyText, file }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      

      if (!token) throw new Error("No token found — please log in again");

      const formData = new FormData();
      formData.append("warrantyText", warrantyText);
      if (file) formData.append("warrantyLogo", file);

      const response = await fetch(`${BASE_URL}/ecommerce/admin/warranties`, {
        method: "POST",
        body: formData,
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok) {
        return rejectWithValue(data);
      }

      return data.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

export const getAllWarranties = createAsyncThunk(
  "/warranty/getAllWarranties",
  async (_, { rejectWithValue }) => {
    try {
       const token = getAuthCookie();
      

      if (!token) throw new Error("No token found — please log in again");
      const res = await axios.get(`${BASE_URL}/ecommerce/admin/warranties`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const deleteWarranty = createAsyncThunk(
  "/warranty/deleteWarranty",
  async (id, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.delete(
        `${BASE_URL}/ecommerce/admin/warranties/${id}`,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );

      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const updateWarranty = createAsyncThunk(
  "warranty/update",
  async ({ id, formData }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");
      const res = await axios.put(
        `${BASE_URL}/ecommerce/admin/warranties/edit/${id}`,
        formData,
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);

const warrantySlice = createSlice({
  name: "warranties",
  initialState: {
    warranties: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    // create
    builder
      .addCase(createWarranty.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createWarranty.fulfilled, (state, action) => {
        state.loading = false;
        state.warranties.push(action.payload);
      })
      .addCase(createWarranty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Something went wrong";
      });
    //   fetch
    builder
      .addCase(getAllWarranties.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllWarranties.fulfilled, (state, action) => {
        state.loading = false;
        state.warranties = action.payload;
      })
      .addCase(getAllWarranties.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    // delete
    builder
      .addCase(deleteWarranty.pending, (state) => {
        state.loading = true;
      })
      .addCase(deleteWarranty.fulfilled, (state, action) => {
        state.loading = false;

        state.warranties = state.warranties.filter(
          (w) => w.id !== action.payload.id
        );
      })
      .addCase(deleteWarranty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to delete warranty";
      });
    // edit
    builder
      .addCase(updateWarranty.pending, (state) => {
        state.loading = true;
      })
      .addCase(updateWarranty.fulfilled, (state, action) => {
        state.loading = false;
        const index = state.warranties.findIndex(
          (w) => w.id === action.payload.id
        );
        if (index !== -1) {
          state.warranties[index] = action.payload;
        }
      })
      .addCase(updateWarranty.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Failed to update warranty";
      });
  },
});

export default warrantySlice.reducer;
