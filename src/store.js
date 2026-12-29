import { configureStore, createSlice, createAsyncThunk, createEntityAdapter } from '@reduxjs/toolkit';

const savedCart = (() => { try { return JSON.parse(localStorage.getItem('lab-cart') || '[]'); } catch { return []; } })();
const productsAdapter = createEntityAdapter();
const seedProducts = [
  {id:1,title:'Cloud Knit Hoodie',category:'clothing',price:58,rating:{rate:4.8},image:'https://images.unsplash.com/photo-1556821840-3a63f95609a7?w=420'},
  {id:2,title:'Everyday Tote',category:'accessories',price:32,rating:{rate:4.5},image:'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=420'},
  {id:3,title:'Studio Headphones',category:'electronics',price:89,rating:{rate:4.9},image:'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=420'},
  {id:4,title:'Ceramic Desk Set',category:'home',price:42,rating:{rate:4.6},image:'https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=420'}
];
export const fetchProducts = createAsyncThunk('products/fetch', async () => {
  try { const res = await fetch('https://fakestoreapi.com/products?limit=12'); if (!res.ok) throw new Error('Could not load Fake Store API. Showing demo products.'); return await res.json(); }
  catch (e) { return {fallback: seedProducts, message: e.message}; }
});
const productsSlice = createSlice({name:'products',initialState:productsAdapter.getInitialState({status:'idle',error:null}),reducers:{},extraReducers:b=>b.addCase(fetchProducts.pending,s=>{s.status='loading';s.error=null}).addCase(fetchProducts.fulfilled,(s,a)=>{s.status='success';if(Array.isArray(a.payload))productsAdapter.setAll(s,a.payload);else{productsAdapter.setAll(s,a.payload.fallback);s.error=a.payload.message}}).addCase(fetchProducts.rejected,(s,a)=>{s.status='error';s.error=a.error.message})});
const cartSlice = createSlice({name:'cart',initialState:{items:savedCart,coupon:''},reducers:{addItem:(s,a)=>{const p=a.payload;const row=s.items.find(x=>x.id===p.id);row?row.quantity++:s.items.push({...p,quantity:1});localStorage.setItem('lab-cart',JSON.stringify(s.items))},removeItem:(s,a)=>{s.items=s.items.filter(x=>x.id!==a.payload);localStorage.setItem('lab-cart',JSON.stringify(s.items))},changeQty:(s,a)=>{const row=s.items.find(x=>x.id===a.payload.id);if(row)row.quantity=Math.max(1,row.quantity+a.payload.delta);localStorage.setItem('lab-cart',JSON.stringify(s.items))},setCoupon:(s,a)=>{s.coupon=a.payload}}});
const authSlice=createSlice({name:'auth',initialState:{user:localStorage.getItem('lab-user')||''},reducers:{login:(s,a)=>{s.user=a.payload;localStorage.setItem('lab-user',a.payload)},logout:s=>{s.user='';localStorage.removeItem('lab-user')}}});
const studentsSlice=createSlice({name:'students',initialState:{items:[]},reducers:{addStudent:(s,a)=>{s.items.push({...a.payload,id:crypto.randomUUID()})},deleteStudent:(s,a)=>{s.items=s.items.filter(x=>x.id!==a.payload)}}});
const attendanceSlice=createSlice({name:'attendance',initialState:{records:[]},reducers:{mark:(s,a)=>{const r=a.payload;const old=s.records.find(x=>x.studentId===r.studentId&&x.subject===r.subject&&x.date===r.date);if(old)old.status=r.status;else s.records.push(r)}}});
const ordersSlice=createSlice({name:'orders',initialState:{items:[]},reducers:{placeOrder:s=>{if(s.cart?.items?.length)s.items.unshift({id:Date.now(),date:new Date().toLocaleDateString(),total:0})}}});
export const {addItem,removeItem,changeQty,setCoupon}=cartSlice.actions;
export const {login,logout}=authSlice.actions;
export const {addStudent,deleteStudent}=studentsSlice.actions;
export const {mark}=attendanceSlice.actions;
export const selectProducts=productsAdapter.getSelectors(s=>s.products).selectAll;
export const store=configureStore({reducer:{products:productsSlice.reducer,cart:cartSlice.reducer,auth:authSlice.reducer,students:studentsSlice.reducer,attendance:attendanceSlice.reducer,orders:ordersSlice.reducer},middleware:getDefault=>getDefault().concat(()=>next=>action=>{if(import.meta.env.DEV)console.info('[assignment action]',action.type);return next(action)})});
