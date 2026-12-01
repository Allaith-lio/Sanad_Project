import { lazy, Suspense } from "react";
import { Route, Routes } from "react-router-dom";
import MainLayout from "./layouts/MainLayout";
import DashboardLayout from "./layouts/DashboardLayout";
import AdminLayout from "./layouts/AdminLayout";
import RequireAuth from "./components/RequireAuth";
import PageLoader from "./components/ui/PageLoader";
import HomePage from "./pages/HomePage";

// Route-level code splitting: each page ships as its own chunk
const AboutPage = lazy(() => import("./pages/AboutPage"));
const ContactPage = lazy(() => import("./pages/ContactPage"));
const AuthPage = lazy(() => import("./pages/AuthPage"));
const OverviewPage = lazy(() => import("./pages/dashboard/OverviewPage"));
const InventoryPage = lazy(() => import("./pages/dashboard/InventoryPage"));
const AlertsPage = lazy(() => import("./pages/dashboard/AlertsPage"));
const ExchangePage = lazy(() => import("./pages/dashboard/ExchangePage"));
const NotificationsPage = lazy(() => import("./pages/dashboard/NotificationsPage"));
const AdminOverviewPage = lazy(() => import("./pages/admin/AdminOverviewPage"));
const AdminPharmaciesPage = lazy(() => import("./pages/admin/AdminPharmaciesPage"));
const AdminInventoryPage = lazy(() => import("./pages/admin/AdminInventoryPage"));

function App() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/contact" element={<ContactPage />} />
      </Route>

      <Route
        path="/login"
        element={
          <Suspense fallback={<PageLoader className="min-h-screen" />}>
            <AuthPage />
          </Suspense>
        }
      />
      <Route
        path="/register"
        element={
          <Suspense fallback={<PageLoader className="min-h-screen" />}>
            <AuthPage />
          </Suspense>
        }
      />

      <Route
        path="/dashboard"
        element={
          <RequireAuth>
            <DashboardLayout />
          </RequireAuth>
        }
      >
        <Route index element={<OverviewPage />} />
        <Route path="inventory" element={<InventoryPage />} />
        <Route path="alerts" element={<AlertsPage />} />
        <Route path="exchange" element={<ExchangePage />} />
        <Route path="notifications" element={<NotificationsPage />} />
      </Route>
      <Route
        path="/admin"
        element={
          <RequireAuth adminOnly>
            <AdminLayout />
          </RequireAuth>
        }
      >
        <Route index element={<AdminOverviewPage />} />
        <Route path="pharmacies" element={<AdminPharmaciesPage />} />
        <Route path="inventory" element={<AdminInventoryPage />} />
      </Route>
    </Routes>
  );
}

export default App;
