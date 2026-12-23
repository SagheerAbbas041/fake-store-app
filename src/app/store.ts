import { configureStore } from "@reduxjs/toolkit";
import productsReducer from "../store/productsSlice";

export const store = configureStore({
  reducer: {
    products: productsReducer,
  },
});

// Root state type
export type RootState = ReturnType<typeof store.getState>;

// Dispatch type
export type AppDispatch = typeof store.dispatch;
