import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, Sun, Moon, Bell, Menu, X, Network, Wifi, LogOut, User, ChevronDown, Shield, Eye, Users } from 'lucide-react';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';
import { searchCommands } from '../../data/commands';
import toast from 'react-hot-toast';

export default function Navbar() {
  const { theme, setTheme, setSearchQuery } = useAppStore();
  const { user, logout } = useAuthStore();
  const [localQuery, setLocalQuery] = useState('');
  const [showResults, setShowResults] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const navigate = useNavigate();

  const results = localQuery.length > 1 ? searchCommands(localQuery).slice(0, 5) : [];

  const handleSearch = (q: string) => {
    setLocalQuery(q);
    setSearchQuery(q);
    setShowResults(q.length > 1);
  };

  const handleLogout = () => {
    logout();
    toast.success('Logged out successfully');
    navigate('/login');
    setShowUserMenu(false);
  };

  const vendorPath: Record<string, string> = {
    VSOL: '/vendor/vsol', BDCOM: '/vendor/bdcom', 'C-DATA': '/vendor/cdata',
    ECOM: '/vendor/ecom', HSGQ: '/vendor/hsgq', DBC: '/vendor/dbc', CoreLink: '/vendor/corelink',
  };

  const currentTime = new Date().toLocaleTimeString('en-US', {
    hour: '2-digit', minute: '2-digit', hour12: false,
  });

  const roleConfig: Record<string, { icon: React.ReactNode; color: string; bg: string }> = {
    admin: { icon: <Shield size={12} />, color: 'text-red-400', bg: 'bg-red-500/20 border-red-500/40' },
    guest: { icon: <Users size={12} />, color: 'text-slate-400', bg: 'bg-slate-500/20 border-slate-500/40' },
  };

  const currentRole = user?.role || 'guest';
  const roleStyle = roleConfig[currentRole];

  return (
    <header className="fixed top-0 right-0 left-0 h-16 z-30 flex items-center gap-4 px-4
      bg-dark-800/90 backdrop-blur-xl border-b border-cyan-500/20">
      {/* Logo on mobile */}
      <div className="flex items-center gap-2 lg:hidden">
        <Network size={20} className="text-cyan-400" />
        <span className="text-sm font-bold text-cyan-400">NOC Pro</span>
      </div>

      {/* Search */}
      <div className="relative flex-1 max-w-lg">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search commands, vendors, categories..."
          value={localQuery}
          onChange={(e) => handleSearch(e.target.value)}
          onBlur={() => setTimeout(() => setShowResults(false), 200)}
          onFocus={() => localQuery.length > 1 && setShowResults(true)}
          className="w-full pl-9 pr-4 py-2 bg-dark-700/60 border border-cyan-500/20 rounded-xl
            text-sm text-slate-200 placeholder-slate-500
            focus:outline-none focus:border-cyan-500/50 focus:ring-1 focus:ring-cyan-500/20
            transition-all duration-200"
        />
        {showResults && results.length > 0 && (
          <div className="absolute top-full left-0 right-0 mt-2 bg-dark-700/95 backdrop-blur-xl
            border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden z-50">
            {results.map((cmd) => (
              <button
                key={cmd.id}
                onMouseDown={() => {
                  navigate(vendorPath[cmd.vendor] || '/dashboard');
                  setShowResults(false);
                  setLocalQuery('');
                }}
                className="w-full flex items-start gap-3 px-4 py-3 hover:bg-cyan-500/10
                  transition-colors border-b border-cyan-500/10 last:border-0 text-left"
              >
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-200 truncate">{cmd.name}</div>
                  <div className="text-xs text-slate-500 truncate font-mono mt-0.5">{cmd.command}</div>
                </div>
                <span className="flex-shrink-0 text-xs px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-400 font-medium">
                  {cmd.vendor}
                </span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Right side */}
      <div className="flex items-center gap-3 ml-auto">
        {/* Status indicators */}
        <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
          <div className="status-online animate-pulse" />
          <span className="text-xs text-emerald-400 font-medium">NOC Active</span>
        </div>

        {/* Time */}
        <div className="hidden lg:flex items-center gap-1.5 text-sm text-slate-400 font-mono">
          <Wifi size={14} className="text-cyan-500 animate-pulse" />
          {currentTime}
        </div>

        {/* Theme toggle */}
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-lg text-slate-400 hover:text-cyan-400 hover:bg-cyan-500/10
            transition-all duration-200 border border-transparent hover:border-cyan-500/30"
          title="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Notifications */}
        <button className="relative p-2 rounded-lg text-slate-400 hover:text-cyan-400
          hover:bg-cyan-500/10 transition-all duration-200">
          <Bell size={18} />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full
            shadow-[0_0_6px_rgba(255,51,102,0.8)] animate-pulse" />
        </button>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setShowUserMenu(!showUserMenu)}
            className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-cyan-500/10
              transition-all duration-200 border border-transparent hover:border-cyan-500/30"
          >
            <div className={`flex items-center gap-1.5 px-2 py-1 rounded-lg ${roleStyle.bg} border`}>
              {roleStyle.icon}
              <span className={`text-xs font-medium ${roleStyle.color}`}>
                {user?.username || 'Guest'}
              </span>
            </div>
            <ChevronDown size={14} className="text-slate-500" />
          </button>

          {showUserMenu && (
            <div className="absolute top-full right-0 mt-2 w-56 bg-dark-700/95 backdrop-blur-xl
              border border-cyan-500/30 rounded-xl shadow-2xl overflow-hidden z-50">
              {/* User info */}
              <div className="p-3 border-b border-cyan-500/10">
                <div className="text-sm font-medium text-slate-200">{user?.username || 'Guest'}</div>
                <div className="flex items-center gap-1.5 mt-1">
                  {roleStyle.icon}
                  <span className={`text-xs ${roleStyle.color}`}>
                    {currentRole.charAt(0).toUpperCase() + currentRole.slice(1)}
                  </span>
                </div>
              </div>

              {/* Permissions summary */}
              <div className="p-3 border-b border-cyan-500/10">
                <div className="text-xs text-slate-500 mb-2">Permissions</div>
                <div className="grid grid-cols-2 gap-1.5 text-xs">
                  <div className={`flex items-center gap-1 ${user?.permissions.canExecuteCommands ? 'text-emerald-400' : 'text-slate-600'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${user?.permissions.canExecuteCommands ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                    Execute
                  </div>
                  <div className={`flex items-center gap-1 ${user?.permissions.canModifyData ? 'text-emerald-400' : 'text-slate-600'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${user?.permissions.canModifyData ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                    Modify
                  </div>
                  <div className={`flex items-center gap-1 ${user?.permissions.canAccessTerminal ? 'text-emerald-400' : 'text-slate-600'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${user?.permissions.canAccessTerminal ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                    Terminal
                  </div>
                  <div className={`flex items-center gap-1 ${user?.permissions.canModifySettings ? 'text-emerald-400' : 'text-slate-600'}`}>
                    <div className={`w-1.5 h-1.5 rounded-full ${user?.permissions.canModifySettings ? 'bg-emerald-400' : 'bg-slate-600'}`} />
                    Settings
                  </div>
                </div>
              </div>

              {/* Logout button */}
              <button
                onClick={handleLogout}
                className="w-full flex items-center gap-2 px-4 py-3 text-red-400
                  hover:bg-red-500/10 transition-all duration-200 text-sm"
              >
                <LogOut size={16} />
                Sign Out
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
