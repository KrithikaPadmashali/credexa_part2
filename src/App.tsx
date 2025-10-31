import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import CredexaHome from './components/CredexaHome';
import AdminDashboard from './components/admin/AdminDashboard';
import CustomerDashboard from './components/customer/CustomerDashboard';
import DashboardHome from './components/admin/DashboardHome';
import CustomerHome from './components/customer/CustomerHome';
import Products from './components/admin/Products';
import CustomerProducts from './components/customer/CustomerProducts';
import Customers from './components/admin/Customers';
import Analytics from './components/admin/Analytics';
import Reports from './components/admin/Reports';
import TimeTravel from './components/admin/TimeTravel';
import BatchProcessing from './components/admin/BatchProcessing';
import CustomerFD from './components/customer/CustomerFD';
import FDCalculator from './components/customer/CustomerCalculator';

interface AuthContextType {
  isAuthenticated: boolean;
  isAdmin: boolean;
  login: (email: string, password: string, role: 'admin' | 'customer') => void;
  logout: () => void;
}

const AuthContext = React.createContext<AuthContextType | null>(null);

export function useAuth() {
  const context = React.useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within an AuthProvider');
  return context;
}

function ProtectedRoute({ children, adminOnly = false }: { children: React.ReactNode; adminOnly?: boolean }) {
  const { isAuthenticated, isAdmin } = useAuth();
  
  if (!isAuthenticated) return <Navigate to="/" />;
  if (adminOnly && !isAdmin) return <Navigate to="/customer" />;
  
  return <>{children}</>;
}

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);

  const handleLogin = (email: string, password: string, role: 'admin' | 'customer') => {
    console.log('Login called with role:', role);
    setIsAuthenticated(true);
    setIsAdmin(role === 'admin');
    
    // Force a re-render after state update
    setTimeout(() => {
      console.log('After login - isAuthenticated:', true, 'isAdmin:', role === 'admin');
    }, 100);
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    setIsAdmin(false);
  };

  return (
    <Router>
      <AuthContext.Provider value={{ isAuthenticated, isAdmin, login: handleLogin, logout: handleLogout }}>
        <Routes>
          {/* Home/Login Route */}
          <Route 
            path="/" 
            element={
              isAuthenticated ? (
                isAdmin ? <Navigate to="/admin" replace /> : <Navigate to="/customer" replace />
              ) : (
                <CredexaHome onLogin={handleLogin} />
              )
            } 
          />

          {/* Admin Routes */}
          <Route
            path="/admin/*"
            element={
              <ProtectedRoute adminOnly>
                <AdminDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="products" element={<Products />} />
            <Route path="customers" element={<Customers />} />
            <Route path="analytics" element={<Analytics />} />
            <Route path="reports" element={<Reports />} />
            <Route path="time-travel" element={<TimeTravel />} />
            <Route path="batch-processing" element={<BatchProcessing />} />
          </Route>

          {/* Customer Routes */}
          <Route
            path="/customer/*"
            element={
              <ProtectedRoute>
                <CustomerDashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<CustomerHome />} />
            <Route path="products" element={<CustomerProducts />} />
            <Route path="my-fds" element={<CustomerFD/>} />
            <Route path="calculator" element={<FDCalculator/>} />
            <Route path="settings" element={<div>Settings</div>} />
          </Route>

          {/* Logout Route */}
          <Route 
            path="/logout" 
            element={
              <Navigate to="/" replace />
            } 
          />

          {/* Catch-all redirect */}
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </AuthContext.Provider>
    </Router>
  );
}