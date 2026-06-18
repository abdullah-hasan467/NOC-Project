import { ReactNode } from 'react';
import { useAppStore } from '../../store/appStore';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';
import NetworkBackground from '../ui/NetworkBackground';

interface MainLayoutProps {
  children: ReactNode;
}

export default function MainLayout({ children }: MainLayoutProps) {
  const { sidebarCollapsed } = useAppStore();

  return (
    <div className="min-h-screen bg-dark-900 flex flex-col relative">
      <NetworkBackground />
      <div className="bg-grid bg-radial-glow fixed inset-0 pointer-events-none z-0" />
      <div className="scan-line" />

      <Sidebar />
      <Navbar />

      <main
        className={`flex-1 flex flex-col transition-all duration-300 relative z-10
          ${sidebarCollapsed ? 'ml-16' : 'ml-60'}
          pt-16`}
      >
        <div className="flex-1 p-6">
          {children}
        </div>
        <Footer />
      </main>
    </div>
  );
}
