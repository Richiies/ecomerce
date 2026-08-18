import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import * as productService from '../../services/productService';

export const fetchProducts = createAsyncThunk('products/fetchAll', async (params, { rejectWithValue }) => {
  try { const res = await productService.getProducts(params); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchCategories = createAsyncThunk('products/fetchCategories', async (_, { rejectWithValue }) => {
  try { const res = await productService.getCategories(); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const fetchProductById = createAsyncThunk('products/fetchById', async (id, { rejectWithValue }) => {
  try { const res = await productService.getProductById(id); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const addProduct = createAsyncThunk('products/add', async (data, { rejectWithValue }) => {
  try { const res = await productService.createProduct(data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const editProduct = createAsyncThunk('products/edit', async ({ id, data }, { rejectWithValue }) => {
  try { const res = await productService.updateProduct(id, data); return res.data; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

export const removeProduct = createAsyncThunk('products/remove', async (id, { rejectWithValue }) => {
  try { await productService.deleteProduct(id); return id; }
  catch (err) { return rejectWithValue(err.response?.data?.message); }
});

const productSlice = createSlice({
  name: 'products',
  initialState: { list: [], categories: [], selected: null, loading: false, error: null },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchProducts.pending, (s) => { s.loading = true; s.error = null; })
      .addCase(fetchProducts.fulfilled, (s, a) => { s.loading = false; s.list = a.payload; })
      .addCase(fetchProducts.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(fetchCategories.fulfilled, (s, a) => { s.categories = a.payload; })
      .addCase(fetchProductById.pending, (s) => { s.loading = true; s.selected = null; })
      .addCase(fetchProductById.fulfilled, (s, a) => { s.loading = false; s.selected = a.payload; })
      .addCase(fetchProductById.rejected, (s, a) => { s.loading = false; s.error = a.payload; })
      .addCase(addProduct.fulfilled, (s, a) => { s.list.unshift(a.payload); })
      .addCase(editProduct.fulfilled, (s, a) => {
        const idx = s.list.findIndex((p) => p._id === a.payload._id);
        if (idx > -1) s.list[idx] = a.payload;
      })
      .addCase(removeProduct.fulfilled, (s, a) => {
        s.list = s.list.filter((p) => p._id !== a.payload);
      });
  }
});

export default productSlice.reducer;
