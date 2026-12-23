
import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../store/productsSlice";
import authReducer from "../store/authSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
    auth: authReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;

export type AppDispatch = typeof store.dispatch;
