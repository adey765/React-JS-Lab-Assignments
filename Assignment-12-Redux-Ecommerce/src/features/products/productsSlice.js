
import {
  createSlice,
  createAsyncThunk,
  createEntityAdapter
} from "@reduxjs/toolkit";

import axios from "axios";

const productsAdapter = createEntityAdapter();

export const fetchProducts = createAsyncThunk(
  "products/fetchProducts",
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(
        "https://fakestoreapi.com/products"
      );

      return response.data;
    } catch (error) {
      return rejectWithValue(
        error.message || "Failed to fetch products"
      );
    }
  }
);

const productsSlice = createSlice({
  name: "products",

  initialState: productsAdapter.getInitialState({
    loading: false,
    error: null,
    selectedCategory: "all",
    searchTerm: "",
    sortBy: "default"
  }),

  reducers: {
    setCategory: (state, action) => {
      state.selectedCategory = action.payload;
    },

    setSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },

    setSortBy: (state, action) => {
      state.sortBy = action.payload;
    }
  },

  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchProducts.fulfilled, (state, action) => {
        state.loading = false;
        productsAdapter.setAll(state, action.payload);
      })

      .addCase(fetchProducts.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  }
});

export const {
  setCategory,
  setSearchTerm,
  setSortBy
} = productsSlice.actions;

export const {
  selectAll: selectAllProducts,
  selectById: selectProductById
} = productsAdapter.getSelectors(
  (state) => state.products
);

export const selectFilteredProducts = (state) => {
  const {
    ids,
    entities,
    selectedCategory,
    searchTerm,
    sortBy
  } = state.products;

  let products = ids
    .map((id) => entities[id])
    .filter(Boolean);

  if (selectedCategory !== "all") {
    products = products.filter(
      (product) => product.category === selectedCategory
    );
  }

  if (searchTerm.trim()) {
    products = products.filter((product) =>
      product.title
        .toLowerCase()
        .includes(searchTerm.toLowerCase())
    );
  }

  if (sortBy === "low-to-high") {
    products.sort((a, b) => a.price - b.price);
  } else if (sortBy === "high-to-low") {
    products.sort((a, b) => b.price - a.price);
  }

  return products;
};

export default productsSlice.reducer;
