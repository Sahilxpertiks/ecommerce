import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "axios";
import { getAuthCookie, removeAuthCookie, setAuthCookie } from "../cookies";
export const URL = "http://localhost:5000";
console.log("URl", URL);

//Create new Items
export const createNewItems = createAsyncThunk(
  "items/create",
  async (items, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found — please log in again");

      const formData = new FormData();
      formData.append("name", items.name);
      formData.append("description", items.description);
      formData.append("price", items.price);
      formData.append("quantity", items.quantity);

      if (Array.isArray(items.itemImage)) {
        items.itemImage.forEach((img) => {
          formData.append("itemImage", img);
        });
      } else if (items.itemImage) {
        formData.append("itemImage", items.itemImage);
      }

      const response = await axios.post(`${URL}/items/create`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      return response.data;
    } catch (error) {
      console.error(error);
      return rejectWithValue(
        error.response?.data || { message: "Create new items failed" }
      );
    }
  }
);

//fetch items
export const fetchItems = createAsyncThunk(
  "items",
  async (_, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) {
        throw new Error("No token found");
      }
      const response = await axios.get(`${URL}/items`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "fetch Items failed" }
      );
    }
  }
);

// update items By Id
export const updateItems = createAsyncThunk(
  "items/update/:id",
  async ({ data, item_id }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found");

      const response = await axios.put(
        `${URL}/items/update//${item_id}`,
        data,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
        }
      );

      return response.data;
    } catch (error) {
      console.error("API Error:", error.response?.data);
      return rejectWithValue(
        error.response?.data || { message: "Failed to update items" }
      );
    }
  }
);

// Delete Items by id
export const deleteItemsbyID = createAsyncThunk(
  "items/id",
  async ({ item_id }, { rejectWithValue }) => {
    try {
      const token = getAuthCookie();
      if (!token) throw new Error("No token found");

      const response = await axios.delete(`${URL}/items/${item_id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
      });

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data || { message: "Failed to Delete sections" }
      );
    }
  }
);

const initialState = {
  allItems: [],
};

const itemsSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

      //fetchItems
      .addCase(fetchItems.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchItems.fulfilled, (state, action) => {
        state.loading = false;
        state.allItems = action.payload;
      })
      .addCase(fetchItems.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default itemsSlice.reducer;
