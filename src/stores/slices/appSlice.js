import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import httpService from "../../services/httpService";

// Helper functions for API calls
export const fetchApp = createAsyncThunk("app/fetchApp", async () => {
  try {
    const data = await httpService.get("api/app");
    return data;
  } catch (error) {
    console.error("Error fetching data:", error);
    throw error;
  }
});

const appSlice = createSlice({
  name: "app",
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchApp.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchApp.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchApp.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
      });
  },
});

export default appSlice.reducer;
