import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

export const fetchHomeProducts = createAsyncThunk(
  'home/fetchHomeProducts',
  async () => {
    const response = await fetch('https://fakestoreapi.com/products?limit=5');
    const data = await response.json();
    return data;
  }
);

const homeSlice = createSlice({
  name: 'home',
  initialState: {
    items: [],
    loading: false,
    error: null,
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchHomeProducts.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchHomeProducts.fulfilled, (state, action) => {
        state.loading = false;
        state.items = action.payload;
      })
      .addCase(fetchHomeProducts.rejected, (state) => {
        state.loading = false;
        state.error = 'Failed to load home products.';
      });
  },
});

export default homeSlice.reducer;
