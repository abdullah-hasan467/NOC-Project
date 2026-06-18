import { useState } from 'react';
import { Settings as SettingsIcon, Sun, Moon, Monitor, Trash2, Download, Bell, Sliders, Shield } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import { useAuthStore } from '../store/authStore';
import toast from 'react-hot-toast';

export default function Settings() {
  const { theme, setTheme, favorites, recentCommands, notes, customCommands } = useAppStore();
  const { user } = useAuthStore();
  const [animationsEnabled, setAnimationsEnabled] = useState(true);

  const canExport = user?.permissions.canExportData;
  const canModify = user?.permissions.canModifyData;

  const exportData = () => {
    if (!canExport) {
      toast.error('Export disabled in read-only mode');
      return;
    }
    const data = {
      favorites,
      recentCommands,
      notes,
      customCommands,
      exportedAt: new Date().toISOString(),
    };
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `noc-backup-${Date.now()}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Data exported successfully!');
  };

  const resetData = () => {
    if (!canModify) {
      toast.error('Reset disabled in read-only mode');
      return;
    }
    if (confirm('Reset all data? This cannot be undone.')) {
      localStorage.removeItem('isp-noc-store');
      window.location.reload();
    }
  };

  return (
    <div className="space-y-6 animate-fade-in-up max-w-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <SettingsIcon size={24} className="text-cyan-400" />
            Settings
          </h1>
          <p className="text-sm text-slate-500 mt-1">Customize your NOC dashboard experience</p>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-500/20 border border-slate-500/30">
          <Shield size={14} className="text-slate-400" />
          <span className="text-xs text-slate-400 font-medium">{user?.role?.toUpperCase()}</span>
        </div>
      </div>

      {/* Theme */}
      <div className="glass-card-dark cyber-border p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Monitor size={16} className="text-cyan-400" />
          Appearance
        </h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            { value: 'dark', label: 'Dark', icon: <Moon size={20} /> },
            { value: 'light', label: 'Light', icon: <Sun size={20} /> },
          ].map((opt) => (
            <button
              key={opt.value}
              onClick={() => setTheme(opt.value as 'dark' | 'light')}
              className={`flex flex-col items-center gap-2 p-4 rounded-xl border transition-all duration-200
                ${theme === opt.value
                  ? 'bg-cyan-500/20 border-cyan-500/60 text-cyan-400'
                  : 'bg-dark-700/40 border-white/10 text-slate-500 hover:border-white/20 hover:text-slate-300'
                }`}
            >
              {opt.icon}
              <span className="text-xs font-medium">{opt.label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Animations */}
      <div className="glass-card-dark cyber-border p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Sliders size={16} className="text-cyan-400" />
          Interface
        </h3>
        <div className="flex items-center justify-between p-3 rounded-lg bg-dark-700/40">
          <div>
            <p className="text-sm text-slate-300">Particle Background</p>
            <p className="text-xs text-slate-600">Animated network nodes</p>
          </div>
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={animationsEnabled}
              onChange={(e) => setAnimationsEnabled(e.target.checked)}
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-slate-700 rounded-full peer peer-checked:bg-cyan-500 transition-colors
              after:content-[''] after:absolute after:top-0.5 after:left-0.5
              after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all
              peer-checked:after:translate-x-5" />
          </label>
        </div>
      </div>

      {/* Data */}
      <div className="glass-card-dark cyber-border p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 flex items-center gap-2">
          <Download size={16} className="text-cyan-400" />
          Data & Backup
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: 'Favorites', count: favorites.length },
            { label: 'Recent', count: recentCommands.length },
            { label: 'Notes', count: notes.length },
            { label: 'Custom Cmds', count: customCommands.length },
          ].map((stat) => (
            <div key={stat.label} className="text-center p-3 rounded-xl bg-dark-700/50 border border-white/5">
              <div className="text-2xl font-bold text-cyan-400 font-mono">{stat.count}</div>
              <div className="text-xs text-slate-500">{stat.label}</div>
            </div>
          ))}
        </div>
        <div className="flex gap-3">
          <button
            onClick={exportData}
            disabled={!canExport}
            className={`cyber-button flex items-center gap-2 ${!canExport ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <Download size={14} />
            Export JSON
          </button>
          <button
            onClick={resetData}
            disabled={!canModify}
            className={`flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/30 text-red-400 rounded-lg transition-all duration-200 text-sm font-medium ${!canModify ? 'opacity-50 cursor-not-allowed' : 'hover:bg-red-500/20'}`}
          >
            <Trash2 size={14} />
            Reset All Data
          </button>
        </div>
      </div>

      {/* About */}
      <div className="glass-card-dark cyber-border p-6">
        <h3 className="text-sm font-semibold text-slate-200 mb-4 flex items-center gap-2">
          <Bell size={16} className="text-cyan-400" />
          About
        </h3>
        <div className="space-y-2 text-sm text-slate-500">
          <div className="flex justify-between">
            <span>Application</span>
            <span className="text-slate-300">ISP NOC Command Center Pro</span>
          </div>
          <div className="flex justify-between">
            <span>Version</span>
            <span className="text-slate-300 font-mono">2.0.0</span>
          </div>
          <div className="flex justify-between">
            <span>Stack</span>
            <span className="text-slate-300">React + Vite + TypeScript</span>
          </div>
          <div className="flex justify-between">
            <span>Total Commands</span>
            <span className="text-cyan-400 font-mono">67+</span>
          </div>
        </div>
      </div>
    </div>
  );
}
