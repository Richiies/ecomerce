import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as orderService from '../../services/orderService';

export const placeOrder = createAsyncThunk('orders/place', async (data, { rejectWithValue }) => {
  try { const res = await orderService.createOrder(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchMyOrders = createAsyncThunk('orders/fetchMine', async (_, { rejectWithValue }) => {
  try { const res = await orderService.getMyOrders(); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchAllOrders = createAsyncThunk('orders/fetchAll', async (_, { rejectWithValue }) => {
  try { const res = await orderService.getAllOrders(); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const changeOrderStatus = createAsyncThunk('orders/updateStatus', async ({ id, orderStatus }, { rejectWithValue }) => {
  try { const res = await orderService.updateOrderStatus(id, orderStatus); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const orderSlice = createSlice({
  name: 'orders',
  initialState: { list: [], loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMyOrders.pending, (s) => { s.loading = true; })
      .addCase(fetchMyOrders.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchMyOrders.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(fetchAllOrders.pending, (s) => { s.loading = true; })
      .addCase(fetchAllOrders.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchAllOrders.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(placeOrder.fulfilled, (s, a) => { s.list.unshift(a.payload); })
      .addCase(changeOrderStatus.fulfilled, (s, a) => {
        const idx = s.list.findIndex((o) => o._id === a.payload._id);
        if (idx > -1) s.list[idx] = a.payload;
      });
  }
});

export default orderSlice.reducer;
