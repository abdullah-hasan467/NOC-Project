import { useState, useMemo } from 'react';
import { Cpu, Search, Tag, ChevronDown, ChevronUp } from 'lucide-react';
import { mikrotikCommands, mikrotikCategories, MikroTikCommand } from '../data/mikrotikCommands';
import CopyButton from '../components/ui/CopyButton';
import FavoriteButton from '../components/ui/FavoriteButton';

interface MtCardProps {
  cmd: MikroTikCommand;
  expanded: boolean;
  onToggle: () => void;
}

function MtCard({ cmd, expanded, onToggle }: MtCardProps) {
  return (
    <div
      className="glass-card-dark cyber-border cyber-border-hover cursor-pointer transition-all duration-300"
      onClick={onToggle}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <span className="text-sm font-semibold text-slate-200">{cmd.name}</span>
            <p className="text-xs text-slate-500 mt-0.5">{cmd.purpose}</p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <FavoriteButton id={cmd.id} />
            <CopyButton text={cmd.command} commandId={cmd.id} vendor="MikroTik" />
            <button className="p-1.5 text-slate-500 hover:text-cyan-400 transition-colors">
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>
        <div className="mt-3 command-block text-xs truncate">
          <span className="text-slate-500 mr-2">&gt;</span>
          {cmd.command}
        </div>
        <div className="flex flex-wrap gap-1 mt-2">
          {cmd.tags.map((t) => (
            <span key={t} className="tag bg-slate-800 text-slate-500 flex items-center gap-1">
              <Tag size={9} />{t}
            </span>
          ))}
        </div>
      </div>

      {expanded && (
        <div className="border-t border-cyan-500/10 p-4 space-y-3 animate-fade-in-up">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Command</p>
            <div className="command-block text-xs whitespace-pre-wrap">{cmd.command}</div>
          </div>
          {cmd.exampleOutput && (
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Example Output</p>
              <div className="command-block text-xs text-emerald-400 whitespace-pre-wrap">{cmd.exampleOutput}</div>
            </div>
          )}
          <CopyButton text={cmd.command} commandId={cmd.id} vendor="MikroTik" size="md" />
        </div>
      )}
    </div>
  );
}

export default function MikroTikPage() {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const filtered = useMemo(() => {
    return mikrotikCommands.filter((c) => {
      const catMatch = selectedCat === 'All' || c.category === selectedCat;
      const searchMatch = !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.command.toLowerCase().includes(search.toLowerCase()) ||
        c.purpose.toLowerCase().includes(search.toLowerCase()) ||
        c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      return catMatch && searchMatch;
    });
  }, [search, selectedCat]);

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <Cpu size={24} className="text-cyan-400" />
            MikroTik Command Center
          </h1>
          <p className="text-sm text-slate-500 mt-1">RouterOS command reference for ISP engineers</p>
        </div>
        <div className="text-right">
          <div className="text-2xl font-bold font-mono text-cyan-400">{filtered.length}</div>
          <div className="text-xs text-slate-500">Commands</div>
        </div>
      </div>

      {/* Search */}
      <div className="relative">
        <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
        <input
          type="text"
          placeholder="Search MikroTik commands..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-cyber w-full pl-9"
        />
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {['All', ...mikrotikCategories].map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCat(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200
              ${selectedCat === cat
                ? 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-400'
                : 'bg-dark-700/40 border border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/10'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Commands */}
      {filtered.length === 0 ? (
        <div className="glass-card-dark cyber-border p-12 text-center">
          <Cpu size={48} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500">No commands match your search</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((cmd) => (
            <MtCard
              key={cmd.id}
              cmd={cmd}
              expanded={expandedId === cmd.id}
              onToggle={() => setExpandedId(expandedId === cmd.id ? null : cmd.id)}
            />
          ))}
        </div>
      )}
    </div>
  );
}
