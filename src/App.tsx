import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import HomePage from '@/app/page';
import ProductsPage from '@/app/products/page';
import ProductDetailPage from '@/app/products/[id]/page';
import CartPage from '@/app/cart/page';
import CheckoutPage from '@/app/checkout/page';
import OrdersPage from '@/app/orders/page';
import OrderDetailPage from '@/app/orders/[id]/page';
import ProfilePage from '@/app/profile/page';
import HealthPage from '@/app/health/page';
import LoginPage from '@/app/auth/login/page';
import RegisterPage from '@/app/auth/register/page';
import NotFound from '@/app/not-found';

export default function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-dvh flex-col bg-background text-foreground antialiased">
        <Navbar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/products/:id" element={<ProductDetailPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/orders" element={<OrdersPage />} />
            <Route path="/orders/:id" element={<OrderDetailPage />} />
            <Route path="/profile" element={<ProfilePage />} />
            <Route path="/health" element={<HealthPage />} />
            <Route path="/auth/login" element={<LoginPage />} />
            <Route path="/auth/register" element={<RegisterPage />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
