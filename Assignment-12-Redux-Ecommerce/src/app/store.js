import { configureStore } from "@reduxjs/toolkit";

import productsReducer from "../features/products/productsSlice";
import cartReducer from "../features/cart/cartSlice";
import authReducer from "../features/auth/authSlice";
import ordersReducer from "../features/orders/ordersSlice";

// Custom Redux Logger Middleware
const loggerMiddleware = (store) => (next) => (action) => {
  console.log("Dispatching:", action.type);

  const result = next(action);

  console.log("Updated State:", store.getState());

  return result;
};

// Load saved state
const loadState = () => {
  try {
    const savedState = localStorage.getItem("shopEaseState");
    return savedState ? JSON.parse(savedState) : undefined;
  } catch {
    return undefined;
  }
};

// Configure Redux Store
export const store = configureStore({
  reducer: {
    products: productsReducer,
    cart: cartReducer,
    auth: authReducer,
    orders: ordersReducer
  },

  preloadedState: loadState(),

  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(loggerMiddleware)
});

// Save state to LocalStorage
store.subscribe(() => {
  try {
    const state = store.getState();

    const savedState = {
      cart: state.cart,
      auth: state.auth,
      orders: state.orders
    };

    localStorage.setItem(
      "shopEaseState",
      JSON.stringify(savedState)
    );
  } catch (error) {
    console.error("Could not save Redux state:", error);
  }
});