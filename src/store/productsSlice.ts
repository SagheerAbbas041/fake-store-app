import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { Product } from "../schemas/product";
import * as api from "../api/products";

// Fetch all products from API
export const fetchProducts = createAsyncThunk(
  "products/fetch",
  api.getProducts,
);

// Products state type
type ProductsState = {
  items: Product[];
  status: "idle" | "loading" | "error";
  error: string | null;
};

// Initial state
const initialState: ProductsState = {
  items: [],
  status: "idle",
  error: null,
};

// Products slice
const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {},

  extraReducers: (builder) => {
    builder
      // Loading
      .addCase(fetchProducts.pending, (state) => {
        state.status = "loading";
        state.error = null;
      })

      // Success
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.status = "idle";
        state.items = action.payload;
      })

      // Error
      .addCase(fetchProducts.rejected, (state, action) => {
        state.status = "error";
        state.error = action.error.message ?? "Failed to fetch products";
      });
  },
});

export default productsSlice.reducer;
