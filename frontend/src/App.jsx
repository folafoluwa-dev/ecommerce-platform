// App.jsx
import ErrorBoundary from "./components/common/ErrorBoundary.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import CategoriesPage from "./pages/CategoriesPage.jsx";
import CategoryPage from "./pages/CategoryPage.jsx";
import HomePage from "./pages/HomePage.jsx";
import { BrowserRouter, Route, Routes } from "react-router-dom"
import ShopPage from "./pages/ShopPage.jsx";
import BlogPage from "./pages/BlogPage.jsx";
import BlogDetailPage from "./pages/BlogDetailPage.jsx";
import ExportServices from "./pages/ExportServicePage.jsx";
import ProductDetailPage from "./pages/ProductDetailPage.jsx";
import SearchPage from "./pages/SearchPage.jsx";
import AuthPage from "./pages/LoginPage.jsx";
import SignupPage from "./pages/Signup.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import CartPage from "./pages/CartPage.jsx";
import { CartProvider } from "./context/CartContext.jsx";
import ProfilePage from "./pages/ProfilePage.jsx";
import CheckoutPage from "./pages/Checkout.jsx";
import OrderSuccessPage from "./pages/OrderSuccessPage.jsx";
import OrdersPage from "./pages/OrdersPage.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import WishlistPage from "./pages/WishlistPage.jsx";
import BlogAdminPage from "./pages/BlogAdminPage.jsx";
import ToastProvider, { useToast } from "./components/common/Toast.jsx";
import ContactPage from "./pages/ContactPage.jsx";
import PrivacyPolicyPage from "./pages/PrivacyPolicyPage.jsx";
import TermsOfServicePage from "./pages/TermsOfServicePage.jsx";

const App = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <CartProvider>
          <ToastProvider>
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="categories" element={<CategoriesPage />} />
              <Route path="/shop/:slug" element={<CategoryPage />} />
              <Route element={<ProtectedRoute />}>
                <Route path="/account" element={<ProfilePage />} />
                <Route path="/orders" element={<OrdersPage />} />
                <Route path="/shop" element={<ShopPage />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/wishlist" element={<WishlistPage />} />
                <Route path="/checkout" element={<CheckoutPage />} />
                <Route path="/order-success/:orderId" element={<OrderSuccessPage />} />
                <Route path="/admin" element={<AdminDashboard />} />
                <Route path="/admin/blog" element={<BlogAdminPage />} />
              </Route>
              <Route path="/product-detail/:id" element={<ProductDetailPage />} />
              <Route path="/login" element={<AuthPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/blog" element={<BlogPage />} />
              <Route path="/blog/:id" element={<BlogDetailPage />} />
              <Route path="/export" element={<ExportServices />} />
              <Route path="/search/product/:search" element={<SearchPage />} />
              <Route path="/signup" element={<SignupPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="/privacy" element={<PrivacyPolicyPage />} />
              <Route path="/terms" element={<TermsOfServicePage />} />
            </Routes>
          </ToastProvider>
        </CartProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;
