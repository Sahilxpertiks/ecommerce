import { getAuthCookie } from "../cookies";
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { BASE_URL } from "../../apiConfig";

export const createProductItems = createAsyncThunk(
  "admin/products/create",
  async (itemData, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.post(
        "http://localhost:5000/ecommerce/admin/products/create",
        itemData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const fetchProducts = createAsyncThunk(
  "items/fetchItems",
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.get(`${BASE_URL}/ecommerce/admin/products`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return res.data.products;
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const deleteProductById = createAsyncThunk(
  "admin/products/delete",
  async (productId, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");

      const res = await axios.delete(
        `${BASE_URL}/ecommerce/admin/products/${productId}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      return { id: productId, message: res.data?.message || "Deleted" };
    } catch (err) {
      return rejectWithValue(err.response?.data || err.message);
    }
  }
);
export const updateProduct = createAsyncThunk(
  "products/updateProduct",
  async ({ productId, productData }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();

      const response = await axios.put(
        `${BASE_URL}/ecommerce/admin/products/${productId}`,
        productData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(error.response?.data || "Update failed");
    }
  }
);

const productSlice = createSlice({
  name: "product",
  initialState: {
    loading: false,
    error: null,
    success: false,
    allItems: [],
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(createProductItems.pending, (state) => {
        state.loading = true;
        state.error = null;
        state.success = false;
      })
      .addCase(createProductItems.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;
      })
      .addCase(createProductItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.allItems = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    // delete
    builder

      .addCase(deleteProductById.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(deleteProductById.fulfilled, (state, action) => {
        state.loading = false;
        state.allItems = state.allItems.filter(
          (p) => p.id !== action.payload.id
        );
      })
      .addCase(deleteProductById.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
    // update
    builder
      .addCase(updateProduct.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(updateProduct.fulfilled, (state, action) => {
        state.loading = false;
        state.success = true;

        // replace updated product inside allItems
        const index = state.allItems.findIndex(
          (p) => p.id === action.payload.product.id
        );
        if (index !== -1) {
          state.allItems[index] = action.payload.product;
        }
      })
      .addCase(updateProduct.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
        state.success = false;
      });
  },
});

export default productSlice.reducer;
