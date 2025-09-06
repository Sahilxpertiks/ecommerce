import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../apiConfig";
import { getAuthCookie } from "../cookies";

export const createAttribute = createAsyncThunk(
  "attributes/createAttribute",
  async (name, { rejectWithValue }) => {
    try {
       const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.post(
        `${BASE_URL}/ecommerce/admin/attributes`,
        { name },
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return res.data;
    } catch (err) {
      return rejectWithValue(
        err.response?.data || { message: "Failed to create attribute" }
      );
    }
  }
);
export const fetchAttributes = createAsyncThunk(
  "attributes/fetchAttributes",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        `${BASE_URL}/ecommerce/admin/attributes`
      );
      return response.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const updateAttribute = createAsyncThunk(
  "attributes/updateAttribute",
  async ({ id, data }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");
      const response = await axios.put(
        `${BASE_URL}/ecommerce/admin/attributes/${id}`,
        data,
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message || "Failed to update attribute"
      );
    }
  }
);
export const deleteAttribute = createAsyncThunk(
  "attributes/deleteAttribute",
  async (id, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");
      const res = await axios.delete(
        `${BASE_URL}/ecommerce/admin/attributes/${id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return { id, message: res.data.message };
    } catch (err) {
      return rejectWithValue(
        err.response?.data || { message: "Failed to delete attribute" }
      );
    }
  }
);

const attributeSlice = createSlice({
  name: "attributes",
  initialState: {
    attributes: [],
    loading: false,
    error: null,
    success: null,
  },
  reducers: {
    clearState: (state) => {
      state.loading = false;
      state.error = null;
      state.success = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(createAttribute.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = null;
      })
      .addCase(createAttribute.fulfilled, (state, action) => {
        state.loading = false;
        state.success =
          action.payload.message || "Attribute created successfully!";

        if (action.payload?.data) {
          state.attributes.push(action.payload.data);
        }
      })
      .addCase(createAttribute.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to create attribute";
      });
    // fetch
    builder
      .addCase(fetchAttributes.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAttributes.fulfilled, (state, action) => {
        state.loading = false;
        state.attributes = action.payload;
      })
      .addCase(fetchAttributes.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
      // edit
 builder
      .addCase(updateAttribute.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateAttribute.fulfilled, (state, action) => {
        state.loading = false;
       
        const index = state.attributes.findIndex(attr => attr.id === action.payload.id);
        if (index !== -1) {
          state.attributes[index] = action.payload;
        }
      })
      .addCase(updateAttribute.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });

    // delete
    builder
      .addCase(deleteAttribute.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteAttribute.fulfilled, (state, action) => {
        state.loading = false;
        state.success = action.payload.message || "Deleted successfully";
      
        state.attributes = state.attributes.filter(
          (attr) => attr.id !== action.payload.id
        );
      })
      .addCase(deleteAttribute.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload?.message || "Failed to delete attribute";
      });
  },
});

export const { clearState } = attributeSlice.actions;
export default attributeSlice.reducer;
