import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    loading: false,
    toast: null,
  },
  reducers: {
    showLoader: (state) => {
      state.loading = true;
    },
    hideLoader: (state) => {
      state.loading = false;
    },
    showToast: (state, action) => {
      state.toast = {
        type: action.payload.type,
        message: action.payload.message,
      };
    },
    hideToast: (state) => {
      state.toast = null;
    },
  },
});

export const { showLoader, hideLoader, showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;
