import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../apiConfig";
import { getAuthCookie } from "../cookies";

export const createAttributeValue = createAsyncThunk(
  "attributeValue/create",
  async ({ attributeId, value }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.post(
        `${BASE_URL}/ecommerce/admin/attribute-values`,
        { attributeId, value },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const getAllAttributeValues = createAsyncThunk(
  "attributeValues/fetchAll",
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.get(
        `${BASE_URL}/ecommerce/admin/attribute-values`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const updateAttributeValue = createAsyncThunk(
  "attributeValue/update",
  async ({ id, value }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.put(
        `${BASE_URL}/ecommerce/admin/attribute-values/${id}`,
        { value },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return res.data.data; 
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const deleteAttributeValue = createAsyncThunk(
  "attributeValue/delete",
  async (id, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");

      await axios.delete(`${BASE_URL}/ecommerce/admin/attribute-values/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return id; 
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
const attributeValueSlice = createSlice({
  name: "attributeValues",
  initialState: {
    values: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createAttributeValue.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(createAttributeValue.fulfilled, (state, action) => {
        state.loading = false;
        state.values.push(action.payload);
      })
      .addCase(createAttributeValue.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    // fetch
    builder
      .addCase(getAllAttributeValues.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getAllAttributeValues.fulfilled, (state, action) => {
        state.loading = false;
        state.values = action.payload;
      })
      .addCase(getAllAttributeValues.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
      // edit
      builder
      .addCase(updateAttributeValue.fulfilled, (state, action) => {
  state.loading = false;

  const idx = state.values.findIndex((val) => val.id === action.payload.id);
  if (idx !== -1) {
    state.values[idx] = action.payload;
  }
})
// delete
.addCase(deleteAttributeValue.fulfilled, (state, action) => {
  state.loading = false;
  state.values = state.values.filter((val) => val.id !== action.payload);
})
  },
});


export default attributeValueSlice.reducer;
