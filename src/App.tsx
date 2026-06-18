import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useEffect } from 'react';
import { useAppStore } from './store/appStore';
import MainLayout from './components/layout/MainLayout';
import ProtectedRoute from './components/auth/ProtectedRoute';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import VendorPage from './pages/VendorPage';
import MikroTikPage from './pages/MikroTikPage';
import OnuTools from './pages/tools/OnuTools';
import MacTools from './pages/tools/MacTools';
import VlanTools from './pages/tools/VlanTools';
import PppoeTools from './pages/tools/PppoeTools';
import DhcpTools from './pages/tools/DhcpTools';
import GponTools from './pages/tools/GponTools';
import PonTools from './pages/tools/PonTools';
import Favorites from './pages/Favorites';
import RecentCommands from './pages/RecentCommands';
import Notes from './pages/Notes';
import Documentation from './pages/Documentation';
import Terminal from './pages/Terminal';
import Settings from './pages/Settings';

export default function App() {
  const { theme } = useAppStore();

  useEffect(() => {
    if (theme === 'light') {
      document.documentElement.classList.add('light');
      document.body.classList.add('light');
    } else {
      document.documentElement.classList.remove('light');
      document.body.classList.remove('light');
    }
  }, [theme]);

  return (
    <BrowserRouter>
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#0a1628',
            color: '#e2e8f0',
            border: '1px solid rgba(0,212,255,0.3)',
            borderRadius: '12px',
            fontSize: '13px',
          },
        }}
      />
      <Routes>
        {/* Public route */}
        <Route path="/login" element={<Login />} />

        {/* Protected routes */}
        <Route
          path="/*"
          element={
            <ProtectedRoute>
              <MainLayout>
                <Routes>
                  <Route path="/" element={<Navigate to="/dashboard" replace />} />
                  <Route path="/dashboard" element={<Dashboard />} />
                  <Route path="/vendor/:vendor" element={<VendorPage />} />
                  <Route path="/mikrotik" element={<MikroTikPage />} />
                  <Route path="/tools/gpon" element={<GponTools />} />
                  <Route path="/tools/onu" element={<OnuTools />} />
                  <Route path="/tools/pon" element={<PonTools />} />
                  <Route path="/tools/vlan" element={<VlanTools />} />
                  <Route path="/tools/mac" element={<MacTools />} />
                  <Route path="/tools/pppoe" element={<PppoeTools />} />
                  <Route path="/tools/dhcp" element={<DhcpTools />} />
                  <Route path="/favorites" element={<Favorites />} />
                  <Route path="/recent" element={<RecentCommands />} />
                  <Route
                    path="/notes"
                    element={
                      <ProtectedRoute requiredPermission="canAddNotes">
                        <Notes />
                      </ProtectedRoute>
                    }
                  />
                  <Route path="/documentation" element={<Documentation />} />
                  <Route
                    path="/terminal"
                    element={
                      <ProtectedRoute requiredPermission="canAccessTerminal">
                        <Terminal />
                      </ProtectedRoute>
                    }
                  />
                  <Route
                    path="/settings"
                    element={
                      <ProtectedRoute requiredPermission="canModifySettings">
                        <Settings />
                      </ProtectedRoute>
                    }
                  />
                </Routes>
              </MainLayout>
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  );
}
