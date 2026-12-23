
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  getProducts,
  getProduct,
  getCategories,
  getProductsByCategory,
} from "../api/products";

import type { Product } from "../schemas/product";

interface ProductsState {
  items: Product[];
  categories: string[];
  selectedProduct: Product | null;

  productsLoading: boolean;
  detailLoading: boolean;
  categoriesLoading: boolean;

  productsError: string | null;
  detailError: string | null;
  categoriesError: string | null;
}

const initialState: ProductsState = {
  items: [],
  categories: [],
  selectedProduct: null,

  productsLoading: false,
  detailLoading: false,
  categoriesLoading: false,

  productsError: null,
  detailError: null,
  categoriesError: null,
};

function getErrorMessage(error: unknown): string {
  return error instanceof Error
    ? error.message
    : "Something went wrong";
}

// Fetch all products
export const fetchProducts = createAsyncThunk<
  Product[],
  void,
  { rejectValue: string }
>("products/fetchProducts", async (_, { rejectWithValue }) => {
  try {
    return await getProducts();
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// Fetch one product
export const fetchProductById = createAsyncThunk<
  Product,
  number,
  { rejectValue: string }
>("products/fetchProductById", async (id, { rejectWithValue }) => {
  try {
    return await getProduct(id);
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// Fetch categories
export const fetchCategories = createAsyncThunk<
  string[],
  void,
  { rejectValue: string }
>("products/fetchCategories", async (_, { rejectWithValue }) => {
  try {
    return await getCategories();
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

// Fetch products by category
export const fetchProductsByCategory = createAsyncThunk<
  Product[],
  string,
  { rejectValue: string }
>("products/fetchProductsByCategory", async (category, { rejectWithValue }) => {
  try {
    return await getProductsByCategory(category);
  } catch (error: unknown) {
    return rejectWithValue(getErrorMessage(error));
  }
});

const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailError = null;
      state.detailLoading = false;
    },
  },

  extraReducers: (builder) => {
    builder
      // All products
      .addCase(fetchProducts.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })
      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchProducts.rejected, (state, action) => {
        if (action.meta.aborted) return;

        state.productsLoading = false;
        state.productsError =
          action.payload ?? action.error.message ?? "Failed to load products";
      })

      // Single product
      .addCase(fetchProductById.pending, (state) => {
        state.detailLoading = true;
        state.detailError = null;
        state.selectedProduct = null;
      })
      .addCase(fetchProductById.fulfilled, (state, action) => {
        state.detailLoading = false;
        state.selectedProduct = action.payload;
        state.detailError = null;
      })
      .addCase(fetchProductById.rejected, (state, action) => {
        if (action.meta.aborted) return;

        state.detailLoading = false;
        state.detailError =
          action.payload ?? action.error.message ?? "Failed to load product";
      })

      // Categories
      .addCase(fetchCategories.pending, (state) => {
        state.categoriesLoading = true;
        state.categoriesError = null;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.categoriesLoading = false;
        state.categories = action.payload;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        if (action.meta.aborted) return;

        state.categoriesLoading = false;
        state.categoriesError =
          action.payload ?? action.error.message ?? "Failed to load categories";
      })

      // Category products
      .addCase(fetchProductsByCategory.pending, (state) => {
        state.productsLoading = true;
        state.productsError = null;
      })
      .addCase(fetchProductsByCategory.fulfilled, (state, action) => {
        state.productsLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        if (action.meta.aborted) return;

        state.productsLoading = false;
        state.productsError =
          action.payload ??
          action.error.message ??
          "Failed to load category products";
      });
  },
});

export const { clearSelectedProduct } = productsSlice.actions;

export default productsSlice.reducer;

