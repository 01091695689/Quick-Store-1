import { Navigate, Route, Routes } from 'react-router-dom';
import Navbar from './Components//Navbar';
import CartDrawer from './Components/CartDrawer';
import ProductsPage from './pages/ProductsPage';
import CheckoutPage from './pages/CheckoutPage';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navbar />
      <CartDrawer />

      <Routes>
        <Route path="/" element={<Navigate to="/products" replace />} />
        <Route path="/products" element={<ProductsPage />} />
        <Route path="/checkout" element={<CheckoutPage />} />
        <Route path="*" element={<Navigate to="/products" replace />} />
      </Routes>
    </div>
  );
}