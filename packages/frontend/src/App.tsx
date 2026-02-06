import { lazy, Suspense } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { RelayEnvironmentProvider } from 'react-relay';
import { ThemeProvider } from 'styled-components';
import { RecoilRoot } from 'recoil';
import styled from 'styled-components';
import RelayEnvironment from '@/relay/environment';
import wooviTheme from '@/theme/wooviTheme';
import GlobalStyles from '@/theme/GlobalStyles';

// Eagerly loaded components (needed immediately)
import Layout from '@components/Layout/Layout';
import PrivateRoute from '@components/PrivateRoute/PrivateRoute';
import ErrorBoundary from '@components/ErrorBoundary/ErrorBoundary';
import { ProductListPageSkeleton, ProductDetailSkeleton, CheckoutSkeleton, AdminDashboardSkeleton, LoginSkeleton, RegisterSkeleton } from '@components/Skeleton/Skeleton';

// Lazy-loaded pages (code-split per route)
const HomePage = lazy(() => import('@pages/Home/Home'));
const LoginPage = lazy(() => import('@pages/Login/Login'));
const RegisterPage = lazy(() => import('@pages/Register/Register'));
const ProductListPage = lazy(() => import('@pages/ProductList/ProductList'));
const ProductDetailPage = lazy(() => import('@pages/ProductDetail/ProductDetail'));
const CheckoutPage = lazy(() => import('@pages/Checkout/Checkout'));
const OrdersPage = lazy(() => import('@pages/Orders/Orders'));
const AdminDashboard = lazy(() => import('@pages/AdminDashboard/AdminDashboard'));
const NotFoundPage = lazy(() => import('@pages/NotFound/NotFound'));

const LoadingContainer = styled.div`
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 50vh;
  color: #666;
  font-size: 1.1rem;
`;

const PageLoader = () => (
  <LoadingContainer>Loading...</LoadingContainer>
);

function App() {
  return (
    <ErrorBoundary>
      <RelayEnvironmentProvider environment={RelayEnvironment as never}>
        <RecoilRoot>
          <ThemeProvider theme={wooviTheme}>
            <GlobalStyles />
            <BrowserRouter>
              <Suspense fallback={<PageLoader />}>
                <Routes>
                  {/* Public routes */}
                  <Route path="/" element={<Layout />}>
                    <Route index element={<HomePage />} />
                    <Route path="login" element={<Suspense fallback={<LoginSkeleton />}><LoginPage /></Suspense>} />
                    <Route path="register" element={<Suspense fallback={<RegisterSkeleton />}><RegisterPage /></Suspense>} />
                    <Route path="products" element={<Suspense fallback={<ProductListPageSkeleton />}><ProductListPage /></Suspense>} />
                    <Route path="products/:slug" element={<Suspense fallback={<ProductDetailSkeleton />}><ProductDetailPage /></Suspense>} />
                    <Route path="checkout" element={<Suspense fallback={<CheckoutSkeleton />}><CheckoutPage /></Suspense>} />

                    {/* Protected routes */}
                    <Route
                      path="orders"
                      element={
                        <PrivateRoute>
                          <OrdersPage />
                        </PrivateRoute>
                      }
                    />
                    <Route
                      path="admin"
                      element={
                        <Suspense fallback={<AdminDashboardSkeleton />}>
                          <PrivateRoute requireAdmin>
                            <AdminDashboard />
                          </PrivateRoute>
                        </Suspense>
                      }
                    />

                    {/* 404 catch-all */}
                    <Route path="*" element={<NotFoundPage />} />
                  </Route>
                </Routes>
              </Suspense>
            </BrowserRouter>
          </ThemeProvider>
        </RecoilRoot>
      </RelayEnvironmentProvider>
    </ErrorBoundary>
  );
}

export default App;
