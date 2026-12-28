import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import type { Cart, CartItem } from "../schemas/cart";
import type { RootState } from "../app/store";

import { getUserCarts, updateCart } from "../api/cart";

// Cart state
interface CartState {
  cart: Cart | null;
  loading: boolean;
  updating: boolean;
  error: string | null;
}

const initialState: CartState = {
  cart: null,
  loading: false,
  updating: false,
  error: null,
};

// Load user's cart
export const fetchUserCart = createAsyncThunk<
  Cart | null,
  number,
  { rejectValue: string }
>("cart/fetchUserCart", async (userId, { rejectWithValue }) => {
  try {
    const carts = await getUserCarts(userId);

    // Find the cart belonging to this user
    const userCart = carts.find((item) => item.userId === userId) ?? null;

    return userCart;
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unable to load cart",
    );
  }
});

// Helper to save updated products to API
async function saveUpdatedCart(
  cart: Cart,
  products: CartItem[],
): Promise<Cart> {
  return updateCart(
    cart.id,
    cart.userId,
    new Date().toISOString().slice(0, 10),
    products,
  );
}

// Add a product to cart
export const addProductToCart = createAsyncThunk<
  Cart,
  number,
  {
    state: RootState;
    rejectValue: string;
  }
>("cart/addProductToCart", async (productId, { getState, rejectWithValue }) => {
  try {
    const cart = getState().cart.cart;

    if (!cart) {
      return rejectWithValue("No cart is available for this user.");
    }

    const existingItem = cart.products.find(
      (item) => item.productId === productId,
    );

    const updatedProducts = existingItem
      ? cart.products.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      : [...cart.products, { productId, quantity: 1 }];

    return await saveUpdatedCart(cart, updatedProducts);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unable to add product",
    );
  }
});

// Change product quantity
export const changeCartQuantity = createAsyncThunk<
  Cart,
  { productId: number; quantity: number },
  {
    state: RootState;
    rejectValue: string;
  }
>(
  "cart/changeCartQuantity",
  async ({ productId, quantity }, { getState, rejectWithValue }) => {
    try {
      if (!Number.isInteger(quantity) || quantity < 1) {
        return rejectWithValue("Quantity must be at least 1.");
      }

      const cart = getState().cart.cart;

      if (!cart) {
        return rejectWithValue("Cart not found.");
      }

      const updatedProducts = cart.products.map((item) =>
        item.productId === productId ? { ...item, quantity } : item,
      );

      return await saveUpdatedCart(cart, updatedProducts);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unable to update quantity",
      );
    }
  },
);

// Remove a product from cart
export const removeCartItem = createAsyncThunk<
  Cart,
  number,
  {
    state: RootState;
    rejectValue: string;
  }
>("cart/removeCartItem", async (productId, { getState, rejectWithValue }) => {
  try {
    const cart = getState().cart.cart;

    if (!cart) {
      return rejectWithValue("Cart not found.");
    }

    const updatedProducts = cart.products.filter(
      (item) => item.productId !== productId,
    );

    return await saveUpdatedCart(cart, updatedProducts);
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : "Unable to remove product",
    );
  }
});

// Cart slice
const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    clearCart: (state) => {
      state.cart = null;
      state.loading = false;
      state.updating = false;
      state.error = null;
    },

    clearCartError: (state) => {
      state.error = null;
    },
  },

  extraReducers: (builder) => {
    builder
      // Fetch cart
      .addCase(fetchUserCart.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUserCart.fulfilled, (state, action) => {
        state.loading = false;
        state.cart = action.payload;
      })
      .addCase(fetchUserCart.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Unable to load cart.";
      })

      // Add product
      .addCase(addProductToCart.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(addProductToCart.fulfilled, (state, action) => {
        state.updating = false;
        state.cart = action.payload;
      })
      .addCase(addProductToCart.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload ?? "Unable to add product.";
      })

      // Change quantity
      .addCase(changeCartQuantity.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(changeCartQuantity.fulfilled, (state, action) => {
        state.updating = false;
        state.cart = action.payload;
      })
      .addCase(changeCartQuantity.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload ?? "Unable to update quantity.";
      })

      // Remove item
      .addCase(removeCartItem.pending, (state) => {
        state.updating = true;
        state.error = null;
      })
      .addCase(removeCartItem.fulfilled, (state, action) => {
        state.updating = false;
        state.cart = action.payload;
      })
      .addCase(removeCartItem.rejected, (state, action) => {
        state.updating = false;
        state.error = action.payload ?? "Unable to remove product.";
      });
  },
});

export const { clearCart, clearCartError } = cartSlice.actions;

export default cartSlice.reducer;
