
import { createSlice } from "@reduxjs/toolkit";

const ordersSlice = createSlice({
  name: "orders",

  initialState: {
    orders: []
  },

  reducers: {
    addOrder: (state, action) => {
      state.orders.push({
        ...action.payload,
        id: Date.now(),
        orderDate: new Date().toLocaleDateString()
      });
    },

    clearOrders: (state) => {
      state.orders = [];
    }
  }
});

export const { addOrder, clearOrders } = ordersSlice.actions;

export default ordersSlice.reducer;
