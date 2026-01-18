import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { useAuth } from './contexts/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import { PAGES } from './constants/routes';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import AdminLayout from './components/layout/AdminLayout';
import HomePageDynamic from './pages/HomePageDynamic';
import ServicesPage from './pages/ServicesPage';
import WorkPage from './pages/WorkPage';
import ProcessPage from './pages/ProcessPage';
import AboutPage from './pages/AboutPage';
import InsightsPage from './pages/InsightsPage';
import ContactPage from './pages/ContactPage';
import AdminLoginPage from './pages/AdminLoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';
import AdminHomepageContentPage from './pages/AdminHomepageContentPage';
import AdminServicesContentPage from './pages/AdminServicesContentPage';
import AdminWorkContentPage from './pages/AdminWorkContentPage';
import AdminProcessContentPage from './pages/AdminProcessContentPage';
import AdminAboutContentPage from './pages/AdminAboutContentPage';
import AdminInsightsContentPage from "./pages/AdminInsightsContentPage";
import AdminLeadsDashboardPage from './pages/AdminLeadsDashboardPage';
import AdminContactContentPage from './pages/AdminContactContentPage';
import AdminChatbotContentPage from './pages/AdminChatbotContentPage';
import AdminUsersPage from './pages/AdminUsersPage';
import ChatBot from './components/ChatBot';
import AdminSettingsPage from './pages/AdminSettingsPage';

const App = () => {
  const location = useLocation();
  const { isAuthenticated } = useAuth();

  // Check if current route is an admin route
  const isAdminRoute = location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-slate-950 font-sans text-slate-200 selection:bg-indigo-500/30">
      {!isAdminRoute && <Navbar />}
      <main>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePageDynamic />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/work" element={<WorkPage />} />
          <Route path="/process" element={<ProcessPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          
          {/* Admin Login - Redirect to dashboard if already authenticated */}
          <Route 
            path="/admin/login" 
            element={
              isAuthenticated ? (
                <Navigate to="/admin/dashboard" replace />
              ) : (
                <AdminLoginPage />
              )
            } 
          />
          
          {/* Protected Admin Routes */}
          <Route 
            path="/admin/*" 
            element={
              <ProtectedRoute>
                <AdminLayout>
                  <Routes>
                    <Route path="dashboard" element={<AdminDashboardPage />} />
                    <Route path="homepage" element={<AdminHomepageContentPage />} />
                    <Route path="services" element={<AdminServicesContentPage />} />
                    <Route path="work" element={<AdminWorkContentPage />} />
                    <Route path="process" element={<AdminProcessContentPage />} />
                    <Route path="about" element={<AdminAboutContentPage />} />
                    <Route path="insights" element={<AdminInsightsContentPage />} />
                    <Route path="leads" element={<AdminLeadsDashboardPage />} />
                    <Route path="contact" element={<AdminContactContentPage />} />
                    <Route path="chatbot" element={<AdminChatbotContentPage />} />
                    <Route path="users" element={<AdminUsersPage />} />
                    <Route path="settings" element={<AdminSettingsPage />} />
                    <Route path="*" element={<Navigate to="/admin/dashboard" replace />} />
                  </Routes>
                </AdminLayout>
              </ProtectedRoute>
            } 
          />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
      {!isAdminRoute && <ChatBot />}
    </div>
  );
};

export default App;
