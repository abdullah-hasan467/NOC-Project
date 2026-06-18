import { useState } from 'react';
import { Clock, Search, Trash2 } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import CopyButton from '../components/ui/CopyButton';

export default function RecentCommands() {
  const { recentCommands } = useAppStore();
  const [search, setSearch] = useState('');

  const filtered = recentCommands.filter((r) =>
    !search ||
    r.command.toLowerCase().includes(search.toLowerCase()) ||
    r.vendor.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
          <Clock size={24} className="text-cyan-400" />
          Recent Commands
        </h1>
        <p className="text-sm text-slate-500 mt-1">{recentCommands.length} recently used commands</p>
      </div>

      {recentCommands.length === 0 ? (
        <div className="glass-card-dark cyber-border p-16 text-center">
          <Clock size={56} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-400">No recent commands</p>
          <p className="text-slate-600 text-sm mt-1">Copy commands from any vendor page to track them here</p>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search recent..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-cyber w-full pl-9"
            />
          </div>
          <div className="space-y-2">
            {filtered.map((r, i) => (
              <div key={`${r.id}-${i}`} className="glass-card-dark cyber-border p-4 flex items-center gap-4">
                <div className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-xs text-cyan-400 font-mono font-bold flex-shrink-0">
                  {i + 1}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="command-block text-xs truncate">{r.command}</div>
                  <div className="flex items-center gap-3 mt-1">
                    <span className="tag bg-cyan-500/10 text-cyan-400">{r.vendor}</span>
                    <span className="text-xs text-slate-600">
                      {new Date(r.timestamp).toLocaleString()}
                    </span>
                  </div>
                </div>
                <CopyButton text={r.command} />
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
