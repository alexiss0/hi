import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';

// Public Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';

// Public Pages
import Home from './pages/Home';
import About from './pages/About';
import Announcements from './pages/Announcements';
import Staff from './pages/Staff';
import ApplyForFood from './pages/ApplyForFood';
import Contact from './pages/Contact';

// Admin Components
import AdminLayout from './admin/components/AdminLayout';

// Admin Pages
import AdminLogin from './admin/pages/AdminLogin';
import DashboardHome from './admin/pages/DashboardHome';
import ManageAnnouncements from './admin/pages/ManageAnnouncements';
import ManageStaff from './admin/pages/ManageStaff';
import ManageFoodApplications from './admin/pages/ManageFoodApplications';
import ManageDocuments from './admin/pages/ManageDocuments';
import AdminSettings from './admin/pages/AdminSettings';

// Hooks
import useAuthStore from './store/authStore';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  
  if (!isAuthenticated) {
    return <Navigate to="/admin/login" replace />;
  }
  
  return children;
};

// Public Layout Component
const PublicLayout = ({ children }) => (
  <>
    <Navbar />
    {children}
    <Footer />
  </>
);

const App = () => {
  return (
    <Router>
      <div className="App">
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#10B981',
                secondary: '#fff',
              },
            },
            error: {
              duration: 4000,
              iconTheme: {
                primary: '#EF4444',
                secondary: '#fff',
              },
            },
          }}
        />

        <Routes>
          {/* Public Routes */}
          <Route path="/" element={
            <PublicLayout>
              <Home />
            </PublicLayout>
          } />
          
          <Route path="/about" element={
            <PublicLayout>
              <About />
            </PublicLayout>
          } />
          
          <Route path="/announcements" element={
            <PublicLayout>
              <Announcements />
            </PublicLayout>
          } />
          
          <Route path="/staff" element={
            <PublicLayout>
              <Staff />
            </PublicLayout>
          } />
          
          <Route path="/apply-for-food" element={
            <PublicLayout>
              <ApplyForFood />
            </PublicLayout>
          } />
          
          <Route path="/contact" element={
            <PublicLayout>
              <Contact />
            </PublicLayout>
          } />

          {/* Admin Routes */}
          <Route path="/admin/login" element={<AdminLogin />} />
          
          <Route path="/admin" element={
            <ProtectedRoute>
              <AdminLayout />
            </ProtectedRoute>
          }>
            <Route index element={<DashboardHome />} />
            <Route path="announcements" element={<ManageAnnouncements />} />
            <Route path="staff" element={<ManageStaff />} />
            <Route path="food-applications" element={<ManageFoodApplications />} />
            <Route path="documents" element={<ManageDocuments />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* Catch all route - redirect to home */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </Router>
  );
};

export default App;