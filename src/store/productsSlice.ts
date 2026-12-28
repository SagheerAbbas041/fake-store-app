import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import {
  getProducts,
  getProduct,
  getCategories,
  getProductsByCategory,
  createProduct as createProductApi,
  updateProduct as updateProductApi,
  deleteProduct as deleteProductApi,
} from "../api/products";

import type { Product, ProductForm } from "../schemas/product";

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

  // Admin CRUD state
  createLoading: boolean;
  updateLoading: boolean;
  deleteLoading: boolean;
  crudError: string | null;

  // Keep local changes while the app is running
  createdProducts: Product[];
  updatedProducts: Product[];
  createdProductIds: number[];
  deletedProductIds: number[];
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

  createLoading: false,
  updateLoading: false,
  deleteLoading: false,
  crudError: null,

  createdProducts: [],
  updatedProducts: [],
  createdProductIds: [],
  deletedProductIds: [],
};

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : "Something went wrong";
}

// Preserve created, updated and deleted products when fetching again
function mergeFetchedProducts(
  state: ProductsState,
  fetchedProducts: Product[],
  category?: string,
): void {
  const isInCategory = (product: Product) =>
    !category || product.category === category;

  const mergedProducts = fetchedProducts
    .filter((product) => !state.deletedProductIds.includes(product.id))
    .map((product) => {
      const updatedProduct = state.updatedProducts.find(
        (item) => item.id === product.id,
      );

      return updatedProduct ?? product;
    })
    .filter(isInCategory);

  const existingIds = new Set(mergedProducts.map((product) => product.id));

  const localProducts = [
    ...state.updatedProducts,
    ...state.createdProducts,
  ].filter(
    (product) =>
      !state.deletedProductIds.includes(product.id) &&
      !existingIds.has(product.id) &&
      isInCategory(product),
  );

  state.items = [...mergedProducts, ...localProducts];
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

// Fetch one product
export const fetchProductById = createAsyncThunk<
  Product,
  number,
  { rejectValue: string; state: { products: ProductsState } }
>("products/fetchProductById", async (id, { rejectWithValue, getState }) => {
  try {
    const productsState = getState().products;

    // Check Redux store before making an API request
    const cachedProduct =
      productsState.items.find((item) => item.id === id) ??
      productsState.createdProducts.find((item) => item.id === id) ??
      productsState.updatedProducts.find((item) => item.id === id);

    // Return the latest product from Redux
    if (cachedProduct) {
      return cachedProduct;
    }

    // Fetch from API only if product is not in Redux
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

// Create a new product
export const createNewProduct = createAsyncThunk<
  Product,
  ProductForm,
  { rejectValue: string; state: { products: ProductsState } }
>(
  "products/createNewProduct",
  async (product, { rejectWithValue, getState }) => {
    try {
      const createdProduct = await createProductApi(product);

      // Fake Store API can return repeated IDs.
      // Generate a unique ID for this app's local product.
      const existingIds = getState().products.items.map((item) => item.id);

      let uniqueId = Date.now();

      while (existingIds.includes(uniqueId)) {
        uniqueId += 1;
      }

      return {
        ...createdProduct,
        id: uniqueId,
      };
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Update an existing product
export const updateExistingProduct = createAsyncThunk<
  Product,
  { id: number; product: ProductForm },
  { rejectValue: string; state: { products: ProductsState } }
>(
  "products/updateExistingProduct",
  async ({ id, product }, { rejectWithValue, getState }) => {
    try {
      const isLocallyCreated =
        getState().products.createdProductIds.includes(id);

      // Locally created products do not need another API request.
      if (isLocallyCreated) {
        return {
          ...product,
          id,
        };
      }

      const updatedProduct = await updateProductApi(id, product);

      return {
        ...updatedProduct,
        id,
      };
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

// Delete a product
export const deleteExistingProduct = createAsyncThunk<
  { id: number; wasCreatedLocally: boolean },
  number,
  { rejectValue: string; state: { products: ProductsState } }
>(
  "products/deleteExistingProduct",
  async (id, { rejectWithValue, getState }) => {
    try {
      const wasCreatedLocally =
        getState().products.createdProductIds.includes(id);

      // Locally created products can be deleted without an API request.
      if (wasCreatedLocally) {
        return {
          id,
          wasCreatedLocally: true,
        };
      }

      const deletedId = await deleteProductApi(id);

      return {
        id: deletedId,
        wasCreatedLocally: false,
      };
    } catch (error: unknown) {
      return rejectWithValue(getErrorMessage(error));
    }
  },
);

const productsSlice = createSlice({
  name: "products",
  initialState,

  reducers: {
    clearSelectedProduct: (state) => {
      state.selectedProduct = null;
      state.detailError = null;
      state.detailLoading = false;
    },

    clearCrudError: (state) => {
      state.crudError = null;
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
        mergeFetchedProducts(state, action.payload);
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
        mergeFetchedProducts(state, action.payload, action.meta.arg);
      })
      .addCase(fetchProductsByCategory.rejected, (state, action) => {
        if (action.meta.aborted) return;

        state.productsLoading = false;
        state.productsError =
          action.payload ??
          action.error.message ??
          "Failed to load category products";
      })

      // Create product
      .addCase(createNewProduct.pending, (state) => {
        state.createLoading = true;
        state.crudError = null;
      })
      .addCase(createNewProduct.fulfilled, (state, action) => {
        state.createLoading = false;

        state.items.unshift(action.payload);
        state.createdProducts.push(action.payload);
        state.createdProductIds.push(action.payload.id);
      })
      .addCase(createNewProduct.rejected, (state, action) => {
        state.createLoading = false;
        state.crudError =
          action.payload ?? action.error.message ?? "Failed to create product";
      })

      // Update product
      .addCase(updateExistingProduct.pending, (state) => {
        state.updateLoading = true;
        state.crudError = null;
      })
      .addCase(updateExistingProduct.fulfilled, (state, action) => {
        state.updateLoading = false;

        const existingProduct = state.items.find(
          (item) => item.id === action.payload.id,
        );

        const updatedProduct: Product = {
          ...action.payload,
          rating: action.payload.rating ?? existingProduct?.rating,
        };

        state.items = state.items.map((item) =>
          item.id === updatedProduct.id ? updatedProduct : item,
        );

        if (state.createdProductIds.includes(updatedProduct.id)) {
          state.createdProducts = state.createdProducts.map((item) =>
            item.id === updatedProduct.id ? updatedProduct : item,
          );
        } else {
          const alreadyUpdated = state.updatedProducts.some(
            (item) => item.id === updatedProduct.id,
          );

          if (alreadyUpdated) {
            state.updatedProducts = state.updatedProducts.map((item) =>
              item.id === updatedProduct.id ? updatedProduct : item,
            );
          } else {
            state.updatedProducts.push(updatedProduct);
          }
        }

        if (state.selectedProduct?.id === updatedProduct.id) {
          state.selectedProduct = updatedProduct;
        }
      })
      .addCase(updateExistingProduct.rejected, (state, action) => {
        state.updateLoading = false;
        state.crudError =
          action.payload ?? action.error.message ?? "Failed to update product";
      })

      // Delete product
      .addCase(deleteExistingProduct.pending, (state) => {
        state.deleteLoading = true;
        state.crudError = null;
      })
      .addCase(deleteExistingProduct.fulfilled, (state, action) => {
        state.deleteLoading = false;

        const { id, wasCreatedLocally } = action.payload;

        state.items = state.items.filter((item) => item.id !== id);
        state.createdProducts = state.createdProducts.filter(
          (item) => item.id !== id,
        );
        state.updatedProducts = state.updatedProducts.filter(
          (item) => item.id !== id,
        );

        if (wasCreatedLocally) {
          state.createdProductIds = state.createdProductIds.filter(
            (itemId) => itemId !== id,
          );
        } else if (!state.deletedProductIds.includes(id)) {
          state.deletedProductIds.push(id);
        }

        if (state.selectedProduct?.id === id) {
          state.selectedProduct = null;
        }
      })
      .addCase(deleteExistingProduct.rejected, (state, action) => {
        state.deleteLoading = false;
        state.crudError =
          action.payload ?? action.error.message ?? "Failed to delete product";
      });
  },
});

export const { clearSelectedProduct, clearCrudError } = productsSlice.actions;

export default productsSlice.reducer;
