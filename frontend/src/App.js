import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';
import AdminRoute from './components/AdminRoute';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import OrdersPage from './pages/OrdersPage';
import AdminDashboard from './pages/AdminDashboard';
import AdminOrdersPage from './pages/AdminOrdersPage';
import './styles/global.css';

function App() {
	return (
		<Router>
			<Navbar />
			<Routes>
				<Route path="/" element={<HomePage />} />
				<Route path="/products/:id" element={<ProductDetailPage />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/register" element={<RegisterPage />} />
				<Route path="/cart" element={<ProtectedRoute><CartPage /></ProtectedRoute>} />
				<Route path="/checkout" element={<ProtectedRoute><CheckoutPage /></ProtectedRoute>} />
				<Route path="/orders" element={<ProtectedRoute><OrdersPage /></ProtectedRoute>} />
				<Route path="/admin" element={<AdminRoute><AdminDashboard /></AdminRoute>} />
				<Route path="/admin/orders" element={<AdminRoute><AdminOrdersPage /></AdminRoute>} />
			</Routes>
		</Router>
	);
}

export default App;
