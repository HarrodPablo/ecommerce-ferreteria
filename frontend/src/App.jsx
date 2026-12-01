import { lazy, Suspense } from 'react';
import { Toaster } from 'react-hot-toast';
import { Navigate, Route, BrowserRouter as Router, Routes } from 'react-router-dom';

import ScrollToTop from './components/ScrollToTop';
import WhatsAppButton from './components/ui/WhatsAppButton';

// Public Hardware Store Catalog Pages
const ShopLayout = lazy(() => import('./components/shop/ShopLayout'));
const HomePage = lazy(() => import('./pages/home/HomePage'));
const Catalog = lazy(() => import('./pages/shop/Catalog'));
const ProductDetail = lazy(() => import('./pages/shop/ProductDetail'));
const BrandsPage = lazy(() => import('./pages/shop/BrandsPage'));
const AboutPage = lazy(() => import('./pages/shop/AboutPage'));
const ContactPage = lazy(() => import('./pages/shop/ContactPage'));
const BecomeClientPage = lazy(() => import('./pages/shop/BecomeClientPage'));

// Admin Routes (preserved untouched for Phase 2)
const AdminLayout = lazy(() => import('./components/admin/AdminLayout'));
const CombosAdmin = lazy(() => import('./pages/admin/Combos'));
const KitsAdmin = lazy(() => import('./pages/admin/Kits'));
const Dashboard = lazy(() => import('./pages/admin/Dashboard'));
const GastosAdmin = lazy(() => import('./pages/admin/Gastos'));
const Login = lazy(() => import('./pages/admin/Login'));
const AuthCallback = lazy(() => import('./pages/admin/AuthCallback'));
const OrdersAdmin = lazy(() => import('./pages/admin/Orders'));
const ProductsAdmin = lazy(() => import('./pages/admin/Products'));
const ReportsAdmin = lazy(() => import('./pages/admin/Reports'));
const CategoriesAdmin = lazy(() => import('./pages/admin/Categories'));
const BrandsAdmin = lazy(() => import('./pages/admin/Brands'));
const PresupuestosAdmin = lazy(() => import('./pages/admin/Presupuestos'));

function App() {
  return (
    <Router>
      <ScrollToTop />
      <WhatsAppButton />
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#FFFFFF',
            color: '#0F172A',
            border: '1px solid #E2E8F0',
            boxShadow: '0 10px 25px -5px rgba(15, 23, 42, 0.12)',
          },
          success: {
            iconTheme: { primary: '#16A34A', secondary: '#FFFFFF' },
          },
          error: {
            iconTheme: { primary: '#D9532F', secondary: '#FFFFFF' },
          },
        }}
      />
      <div className="min-h-screen flex flex-col font-sans bg-white text-slate-900">
        <Suspense
          fallback={
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
              <div className="flex flex-col items-center gap-3">
                <div className="w-9 h-9 border-2 border-petrol border-t-terracotta rounded-full animate-spin" />
                <span className="text-xs font-mono text-slate-500">Cargando catálogo...</span>
              </div>
            </div>
          }
        >
          <Routes>
            {/* Public Catalog Routes */}
            <Route path="/" element={<ShopLayout />}>
              <Route index element={<HomePage />} />
              <Route path="catalogo" element={<Catalog />} />
              <Route path="catalog" element={<Navigate to="/catalogo" replace />} />
              <Route path="producto/:id" element={<ProductDetail />} />
              <Route path="marcas" element={<BrandsPage />} />
              <Route path="empresa" element={<AboutPage />} />
              <Route path="contacto" element={<ContactPage />} />
              <Route path="quiero-ser-cliente" element={<BecomeClientPage />} />
              <Route path="cart" element={<Navigate to="/catalogo" replace />} />
              <Route path="combos/:id" element={<Navigate to="/catalogo" replace />} />
            </Route>

            {/* Admin Routes (Phase 2) */}
            <Route path="/admin/login" element={<Login />} />
            <Route path="/admin/auth/callback" element={<AuthCallback />} />
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<Dashboard />} />
              <Route path="products" element={<ProductsAdmin />} />
              <Route path="categories" element={<CategoriesAdmin />} />
              <Route path="brands" element={<BrandsAdmin />} />
              <Route path="kits" element={<KitsAdmin />} />
              <Route path="combos" element={<CombosAdmin />} />
              <Route path="orders" element={<OrdersAdmin />} />
              <Route path="reports" element={<ReportsAdmin />} />
              <Route path="gastos" element={<GastosAdmin />} />
              <Route path="presupuestos" element={<PresupuestosAdmin />} />
            </Route>

            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </Suspense>
      </div>
    </Router>
  );
}

export default App;
