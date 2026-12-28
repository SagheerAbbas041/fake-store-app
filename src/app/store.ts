import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../store/productsSlice";
import authReducer from "../store/authSlice";
import cartReducer from "../store/cartSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    auth: authReducer,
    cart: cartReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
