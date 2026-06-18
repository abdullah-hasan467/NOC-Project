import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard, Server, Cpu, Network, Wifi, Settings,
  Star, Clock, FileText, BookOpen, ChevronLeft, ChevronRight,
  Layers, Globe, Zap, Radio, Activity, TerminalSquare,
} from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import type { Permissions } from '../../store/authStore';

interface NavItem {
  path: string;
  label: string;
  icon: React.ReactNode;
  group?: string;
  requiredPermission?: keyof Permissions;
}

const navItems: NavItem[] = [
  { path: '/dashboard', label: 'World Dashboard', icon: <Globe size={18} />, group: 'main' },
  { path: '/vendor/vsol', label: 'VSOL OLT', icon: <Server size={18} />, group: 'vendors' },
  { path: '/vendor/bdcom', label: 'BDCOM OLT', icon: <Server size={18} />, group: 'vendors' },
  { path: '/vendor/cdata', label: 'C-DATA OLT', icon: <Server size={18} />, group: 'vendors' },
  { path: '/vendor/ecom', label: 'ECOM OLT', icon: <Server size={18} />, group: 'vendors' },
  { path: '/vendor/hsgq', label: 'HSGQ OLT', icon: <Server size={18} />, group: 'vendors' },
  { path: '/vendor/dbc', label: 'DBC OLT', icon: <Server size={18} />, group: 'vendors' },
  { path: '/vendor/corelink', label: 'CoreLink OLT', icon: <Server size={18} />, group: 'vendors' },
  { path: '/mikrotik', label: 'MikroTik', icon: <Cpu size={18} />, group: 'tools' },
  { path: '/tools/gpon', label: 'GPON Tools', icon: <Network size={18} />, group: 'tools' },
  { path: '/tools/onu', label: 'ONU Tools', icon: <Wifi size={18} />, group: 'tools' },
  { path: '/tools/pon', label: 'PON Tools', icon: <Radio size={18} />, group: 'tools' },
  { path: '/tools/vlan', label: 'VLAN Tools', icon: <Layers size={18} />, group: 'tools' },
  { path: '/tools/mac', label: 'MAC Tools', icon: <Globe size={18} />, group: 'tools' },
  { path: '/tools/pppoe', label: 'PPPoE Tools', icon: <Zap size={18} />, group: 'tools' },
  { path: '/tools/dhcp', label: 'DHCP Tools', icon: <Activity size={18} />, group: 'tools' },
  { path: '/favorites', label: 'Favorites', icon: <Star size={18} />, group: 'manage' },
  { path: '/recent', label: 'Recent Commands', icon: <Clock size={18} />, group: 'manage' },
  { path: '/notes', label: 'Notes', icon: <FileText size={18} />, group: 'manage', requiredPermission: 'canAddNotes' },
  { path: '/documentation', label: 'Documentation', icon: <BookOpen size={18} />, group: 'manage' },
  { path: '/terminal', label: 'Terminal', icon: <TerminalSquare size={18} />, group: 'manage', requiredPermission: 'canAccessTerminal' },
  { path: '/settings', label: 'Settings', icon: <Settings size={18} />, group: 'manage', requiredPermission: 'canModifySettings' },
];

const groups: { key: string; label: string }[] = [
  { key: 'main', label: '' },
  { key: 'vendors', label: 'OLT Vendors' },
  { key: 'tools', label: 'Network Tools' },
  { key: 'manage', label: 'Management' },
];

export default function Sidebar() {
  const { sidebarCollapsed, toggleSidebar } = useAppStore();
  const { user, isAuthenticated } = useAuthStore();
  const location = useLocation();

  const canAccess = (item: NavItem): boolean => {
    if (!item.requiredPermission) return true;
    return user?.permissions[item.requiredPermission] ?? false;
  };

  if (!isAuthenticated) return null;

  return (
    <aside
      className={`fixed left-0 top-0 h-full z-40 flex flex-col
        bg-dark-800/95 backdrop-blur-xl border-r border-cyan-500/20
        transition-all duration-300 ease-in-out
        ${sidebarCollapsed ? 'w-16' : 'w-60'}`}
    >
      {/* Logo */}
      <div className={`flex items-center h-16 border-b border-cyan-500/20 px-3 ${sidebarCollapsed ? 'justify-center' : 'gap-3'}`}>
        <div className="w-8 h-8 flex-shrink-0 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center">
          <Network size={18} className="text-cyan-400" />
        </div>
        {!sidebarCollapsed && (
          <div className="min-w-0">
            <div className="text-xs font-bold text-cyan-400 leading-tight truncate">NOC Command</div>
            <div className="text-[10px] text-slate-500 truncate">Center Pro</div>
          </div>
        )}
      </div>

      {/* Nav Items */}
      <nav className="flex-1 overflow-y-auto scrollbar-hide py-3 px-2">
        {groups.map((group) => {
          const items = navItems.filter((n) => n.group === group.key);
          return (
            <div key={group.key} className="mb-2">
              {group.label && !sidebarCollapsed && (
                <p className="text-[10px] font-semibold text-slate-600 uppercase tracking-widest px-2 mb-1.5 mt-3">
                  {group.label}
                </p>
              )}
              {items.filter((item) => canAccess(item)).map((item) => {
                const isActive = location.pathname === item.path ||
                  (item.path !== '/dashboard' && location.pathname.startsWith(item.path));
                return (
                  <NavLink
                    key={item.path}
                    to={item.path}
                    title={sidebarCollapsed ? item.label : undefined}
                    className={`sidebar-item mb-0.5 ${isActive ? 'sidebar-item-active' : ''} ${sidebarCollapsed ? 'justify-center px-2' : ''}`}
                  >
                    <span className={`flex-shrink-0 ${isActive ? 'text-cyan-400' : ''}`}>
                      {item.icon}
                    </span>
                    {!sidebarCollapsed && <span className="truncate">{item.label}</span>}
                  </NavLink>
                );
              })}
            </div>
          );
        })}
      </nav>

      {/* Collapse Toggle */}
      <div className="border-t border-cyan-500/20 p-2">
        <button
          onClick={toggleSidebar}
          className="w-full flex items-center justify-center gap-2 py-2 px-3 rounded-lg
            text-slate-500 hover:text-cyan-400 hover:bg-cyan-500/10 transition-all duration-200"
        >
          {sidebarCollapsed ? <ChevronRight size={18} /> : (
            <>
              <ChevronLeft size={18} />
              <span className="text-xs font-medium">Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}
