import { useState } from 'react';
import { Star, Search, WifiOff } from 'lucide-react';
import { allCommands } from '../data/commands';
import { mikrotikCommands } from '../data/mikrotikCommands';
import { useAppStore } from '../store/appStore';
import CopyButton from '../components/ui/CopyButton';
import FavoriteButton from '../components/ui/FavoriteButton';

export default function Favorites() {
  const { favorites } = useAppStore();
  const [search, setSearch] = useState('');

  const allCmds = [...allCommands, ...mikrotikCommands.map((m) => ({
    ...m, vendor: 'MikroTik', purpose: m.purpose, exampleOutput: m.exampleOutput, notes: undefined,
  }))];

  const favCmds = allCmds
    .filter((c) => favorites.includes(c.id))
    .filter((c) => !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.command.toLowerCase().includes(search.toLowerCase())
    );

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Star size={24} className="text-yellow-400" />
            Favorites
          </h1>
          <p className="text-sm text-slate-500 mt-1">{favorites.length} saved commands</p>
        </div>
      </div>

      {favorites.length === 0 ? (
        <div className="glass-card-dark cyber-border p-16 text-center">
          <Star size={56} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-400 font-medium">No favorites yet</p>
          <p className="text-slate-600 text-sm mt-2">Click the star icon on any command to save it here</p>
        </div>
      ) : (
        <>
          <div className="relative">
            <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search favorites..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="input-cyber w-full pl-9"
            />
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            {favCmds.map((cmd) => (
              <div key={cmd.id} className="glass-card-dark cyber-border cyber-border-hover p-4">
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-sm font-semibold text-slate-200">{cmd.name}</span>
                      <span className="tag bg-cyan-500/10 text-cyan-400">{cmd.vendor}</span>
                    </div>
                    <p className="text-xs text-slate-500">{cmd.purpose}</p>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <FavoriteButton id={cmd.id} />
                    <CopyButton text={cmd.command} commandId={cmd.id} vendor={cmd.vendor} />
                  </div>
                </div>
                <div className="command-block text-xs">{cmd.command}</div>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
