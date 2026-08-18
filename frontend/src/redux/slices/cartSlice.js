import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as cartService from '../../services/cartService';

export const fetchCart = createAsyncThunk('cart/fetch', async (_, { rejectWithValue }) => {
  try { const res = await cartService.getCart(); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const addItemToCart = createAsyncThunk('cart/add', async ({ productId, quantity }, { rejectWithValue }) => {
  try { const res = await cartService.addToCart(productId, quantity); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const updateItem = createAsyncThunk('cart/update', async ({ itemId, quantity }, { rejectWithValue }) => {
  try { const res = await cartService.updateCartItem(itemId, quantity); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const removeItem = createAsyncThunk('cart/remove', async (itemId, { rejectWithValue }) => {
  try { const res = await cartService.removeFromCart(itemId); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const emptyCart = createAsyncThunk('cart/clear', async (_, { rejectWithValue }) => {
  try { await cartService.clearCart(); return { items: [], total: 0 }; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const setCartState = (state, action) => {
  state.loading = false;
  state.items = action.payload.items;
  state.total = action.payload.total;
};

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [], total: 0, loading: false, error: null },
  reducers: {
    clearCartLocal(state) { state.items = []; state.total = 0; }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCart.pending, (s) => { s.loading = true; })
      .addCase(fetchCart.fulfilled, setCartState)
      .addCase(fetchCart.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(addItemToCart.fulfilled, setCartState)
      .addCase(updateItem.fulfilled, setCartState)
      .addCase(removeItem.fulfilled, setCartState)
      .addCase(emptyCart.fulfilled, setCartState);
  }
});

export const { clearCartLocal } = cartSlice.actions;
export default cartSlice.reducer;
