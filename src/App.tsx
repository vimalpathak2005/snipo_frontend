// src/App.tsx
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import ErrorBoundary from "@/components/ErrorBoundary";
import { useEffect, useState } from "react";
import { isAuthenticated, getUserData, authAPI } from "@/lib/api";
import ScrollToTop from '@/components/ScrollToTop';

// ========== PUBLIC PAGES ==========
import Index from "./pages/Index";
import LoginPage from "./pages/Login";
import RegisterPage from "./pages/Register";
import VerifyEmail from "./pages/VerifyEmail";
import NotFound from "./pages/NotFound";
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";

// Marketing pages
import About from "./pages/About";
import FAQ from "./pages/FAQ";
import Features from "./pages/Features";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Enterprise from "./pages/Enterprise";
import Blog from "./pages/Blog";
import Resources from "./pages/Resources";
import Developers from "./pages/Developers";
import Integrations from "./pages/Integrations";

// Legal pages
import Privacy from "./pages/Privacy";
import Terms from "./pages/Terms";

// ========== DASHBOARD PAGES ==========
import DashboardHome from "./pages/dashboard/DashboardHome";
import CreateLink from "./pages/dashboard/CreateLink";
import MyLinks from "./pages/dashboard/MyLinks";
import Analytics from "./pages/dashboard/Analytics";
import QRCodes from "./pages/dashboard/QRCodes";
import Documentation from "./pages/dashboard/documentation";

// ========== NEW PAGES SYSTEM ==========
// Public page viewer
import PageViewer from '@/pages/PageViewer';

// Dashboard pages components
import PagesDashboard from "@/components/dashboard/PagesDashboard";
import PageBuilder from "@/components/pages/PageBuilder";
import TemplateSelector from "@/components/pages/TemplateSelector";
import PagePreview from "@/components/pages/PagePreview";

// ========== ADMIN PAGES ==========
import AdminLayout from "@/components/admin/AdminLayout";
import AdminDashboard from "@/pages/admin/Dashboard";
import AdminUsers from "@/pages/admin/Users";
import AdminURLs from "@/pages/admin/URLs";
import AdminAnalytics from "@/pages/admin/Analytics";
import AdminSearch from "@/pages/admin/Search";
import AdminSettings from "@/pages/admin/Settings";
import AdminUserDetail from "@/pages/admin/UserDetail";
import AdminURLDetail from "@/pages/admin/URLDetail";

// ========== COMPONENTS ==========
import { DashboardLayout } from "./components/DashboardLayout";
import Settings from '@/components/Settings';

// Create query client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
    },
  },
});

// ========== AUTH HELPER COMPONENTS ==========

// Auth initializer component
const AuthInitializer = () => {
  const location = useLocation();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    const checkAuth = async () => {
      await new Promise(resolve => setTimeout(resolve, 100));
      
      const isAuth = isAuthenticated();
      const user = getUserData();
      
      if (isAuth && user) {
        if (user.isActive === false && !location.pathname.includes('/logout')) {
          authAPI.logout();
          sessionStorage.setItem('accountDeactivated', 'true');
          window.location.href = '/login';
          return;
        }
      }
      
      setAuthChecked(true);
    };

    checkAuth();
  }, [location]);

  if (!authChecked && (location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/admin'))) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  return null;
};

// Home redirect component
const HomeRedirect = () => {
  const isAuth = isAuthenticated();
  const user = getUserData();
  const [checking, setChecking] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setChecking(false);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  const manuallyLoggedOut = sessionStorage.getItem('manuallyLoggedOut');
  
  if (manuallyLoggedOut === 'true') {
    sessionStorage.removeItem('manuallyLoggedOut');
    return <Index />;
  }
  
  const accountDeactivated = sessionStorage.getItem('accountDeactivated');
  if (accountDeactivated === 'true') {
    sessionStorage.removeItem('accountDeactivated');
    return <Index />;
  }
  
  if (isAuth && user && user.isActive !== false) {
    if (user?.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }
  
  return <Index />;
};

// Auth page redirect component
const AuthPageRedirect = ({ 
  children, 
  authRequired = false,
  adminOnly = false 
}: { 
  children: React.ReactNode;
  authRequired?: boolean;
  adminOnly?: boolean;
}) => {
  const isAuth = isAuthenticated();
  const user = getUserData();
  const location = useLocation();
  const [checking, setChecking] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setChecking(false);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (isAuth && user?.isActive === false) {
    authAPI.logout();
    sessionStorage.setItem('accountDeactivated', 'true');
    return <Navigate to="/login" replace />;
  }
  
  if (adminOnly && (!isAuth || user?.role !== 'admin')) {
    sessionStorage.setItem('redirectAfterLogin', location.pathname + location.search);
    return <Navigate to="/login" replace />;
  }
  
  if (isAuth && !authRequired) {
    if (user?.role === 'admin') {
      return <Navigate to="/admin" replace />;
    }
    return <Navigate to="/dashboard" replace />;
  }
  
  if (authRequired && !isAuth) {
    sessionStorage.setItem('redirectAfterLogin', location.pathname + location.search);
    return <Navigate to="/login" replace />;
  }
  
  return <>{children}</>;
};

// Admin access check component
const AdminAccessCheck = ({ children }: { children: React.ReactNode }) => {
  const user = getUserData();
  const [checking, setChecking] = useState(true);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      setChecking(false);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  if (checking) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }
  
  if (!user || user.role !== 'admin' || user.isActive === false) {
    if (user?.isActive === false) {
      authAPI.logout();
      sessionStorage.setItem('accountDeactivated', 'true');
    }
    return <Navigate to="/dashboard" replace />;
  }
  
  return <>{children}</>;
};

// Logout page component
const LogoutPage = () => {
  useEffect(() => {
    authAPI.logout();
    sessionStorage.setItem('manuallyLoggedOut', 'true');
    sessionStorage.removeItem('redirectAfterLogin');
    
    setTimeout(() => {
      window.location.href = '/';
    }, 100);
  }, []);
  
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mx-auto mb-4"></div>
        <p className="text-muted-foreground">Logging out...</p>
      </div>
    </div>
  );
};

// Health check component
const HealthCheck = () => {
  const [time, setTime] = useState(new Date().toISOString());
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date().toISOString());
    }, 1000);
    
    return () => clearInterval(interval);
  }, []);
  
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="p-8 rounded-2xl border border-border bg-card shadow-lg max-w-lg w-full">
        <h1 className="text-3xl font-bold mb-6 flex items-center gap-2">
          <span className="text-green-500">🩺</span> Health Check
        </h1>
        <div className="space-y-3 font-mono text-sm">
          <div className="flex justify-between items-center p-2 bg-muted rounded">
            <span>✅ Frontend status:</span>
            <span className="font-semibold text-green-600">Running</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-muted rounded">
            <span>📅 Current time:</span>
            <span className="font-mono">{time}</span>
          </div>
          <div className="flex justify-between items-center p-2 bg-muted rounded">
            <span>🔑 Token exists:</span>
            <span className={`font-semibold ${localStorage.getItem('token') ? 'text-green-600' : 'text-red-600'}`}>
              {localStorage.getItem('token') ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="flex justify-between items-center p-2 bg-muted rounded">
            <span>🔐 Token valid:</span>
            <span className={`font-semibold ${isAuthenticated() ? 'text-green-600' : 'text-red-600'}`}>
              {isAuthenticated() ? 'Yes' : 'No'}
            </span>
          </div>
          <div className="flex justify-between items-center p-2 bg-muted rounded">
            <span>👤 User role:</span>
            <span className="font-semibold">{getUserData()?.role || 'Not logged in'}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

// ========== MAIN APP COMPONENT ==========
const App = () => {
  return (
    <ErrorBoundary>
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <BrowserRouter>
            <ScrollToTop />
            <AuthInitializer />
            <Routes>
              {/* ========== PUBLIC ROUTES ========== */}
              
              {/* Home page with smart redirect */}
              <Route path="/" element={<HomeRedirect />} />
              
              {/* Marketing Pages */}
              <Route path="/about" element={<About />} />
              <Route path="/features" element={<Features />} />
              <Route path="/pricing" element={<Pricing />} />
              <Route path="/enterprise" element={<Enterprise />} />
              <Route path="/faq" element={<FAQ />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="/blog" element={<Blog />} />
              <Route path="/resources" element={<Resources />} />
              
              {/* Technical Pages */}
              <Route path="/developers" element={<Developers />} />
              <Route path="/integrations" element={<Integrations />} />
              
              {/* Legal Pages */}
              <Route path="/privacy" element={<Privacy />} />
              <Route path="/terms" element={<Terms />} />
              
              {/* Auth Pages */}
              <Route 
                path="/login" 
                element={
                  <AuthPageRedirect>
                    <LoginPage />
                  </AuthPageRedirect>
                } 
              />
              <Route 
                path="/register" 
                element={
                  <AuthPageRedirect>
                    <RegisterPage />
                  </AuthPageRedirect>
                } 
              />
              <Route path="/verify-email" element={<VerifyEmail />} />
              <Route path="/forgot-password" element={<ForgotPassword />} />
              <Route path="/reset-password" element={<ResetPassword />} />
              
              {/* Logout Route */}
              <Route path="/logout" element={<LogoutPage />} />
              
              {/* Public page viewer */}
              <Route path="/m/:pageId" element={<PageViewer />} />
              
              {/* Preview page */}
              <Route path="/preview/:shortId" element={<PagePreview />} />
              
              {/* ========== DASHBOARD ROUTES ========== */}
              <Route 
                path="/dashboard" 
                element={
                  <AuthPageRedirect authRequired>
                    <DashboardLayout />
                  </AuthPageRedirect>
                }
              >
                {/* Dashboard Home & Existing Features */}
                <Route index element={<DashboardHome />} />
                <Route path="create" element={<CreateLink />} />
                <Route path="links" element={<MyLinks />} />
                <Route path="analytics" element={<Analytics />} />
                <Route path="analytics/:shortCode" element={<Analytics />} />
                <Route path="qr-codes" element={<QRCodes />} />
                <Route path="qr-codes/:shortCode" element={<QRCodes />} />
                <Route path="settings" element={<Settings />} />
                <Route path="docs" element={<Documentation />} />
                
                {/* ========== NEW PAGES SYSTEM ROUTES ========== */}
                <Route path="pages" element={<PagesDashboard />} />
                <Route path="pages/new" element={<TemplateSelector />} />
                <Route path="pages/edit/:pageId" element={<PageBuilder />} />
              </Route>
              
              {/* ========== PROTECTED ADMIN DASHBOARD ROUTES ========== */}
              <Route 
                path="/admin" 
                element={
                  <AuthPageRedirect authRequired adminOnly>
                    <AdminAccessCheck>
                      <AdminLayout />
                    </AdminAccessCheck>
                  </AuthPageRedirect>
                }
              >
                <Route index element={<AdminDashboard />} />
                <Route path="analytics" element={<AdminAnalytics />} />
                <Route path="users" element={<AdminUsers />} />
                <Route path="users/:userId" element={<AdminUserDetail />} />
                <Route path="urls" element={<AdminURLs />} />
                <Route path="urls/:urlId" element={<AdminURLDetail />} />
                <Route path="search" element={<AdminSearch />} />
                <Route path="settings" element={<AdminSettings />} />
              </Route>
              
              {/* ========== REDIRECTS ========== */}
              <Route path="/home" element={<Navigate to="/" replace />} />
              <Route path="/auth" element={<Navigate to="/login" replace />} />
              <Route path="/signup" element={<Navigate to="/register" replace />} />
              <Route path="/signin" element={<Navigate to="/login" replace />} />
              <Route path="/docs" element={<Navigate to="/dashboard/docs" replace />} />
              
              {/* ========== UTILITY ROUTES ========== */}
              <Route path="/health" element={<HealthCheck />} />
              
              <Route 
                path="/status" 
                element={
                  <div className="min-h-screen flex items-center justify-center bg-background">
                    <div className="text-center">
                      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-green-500/10 text-green-600 mb-4">
                        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                        All systems operational
                      </div>
                      <h1 className="text-2xl font-bold">Status Page</h1>
                      <p className="text-muted-foreground mt-2">
                        Visit status.snipzo.com for detailed status
                      </p>
                    </div>
                  </div>
                } 
              />
              
              {/* ========== CATCH-ALL ROUTE ========== */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        </TooltipProvider>
      </QueryClientProvider>
    </ErrorBoundary>
  );
};

export default App;