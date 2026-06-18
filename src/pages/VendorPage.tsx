import { useState, useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Search, Filter, Server, Tag, ChevronDown, ChevronUp, Terminal } from 'lucide-react';
import { allCommands, commandCategories, Command } from '../data/commands';
import CopyButton from '../components/ui/CopyButton';
import FavoriteButton from '../components/ui/FavoriteButton';
import { useAppStore } from '../store/appStore';

const vendorMeta: Record<string, { name: string; description: string; color: string; model: string }> = {
  vsol: { name: 'VSOL', description: 'VSOL OLT Command Library', color: '#00d4ff', model: 'V1600G/V1600D Series' },
  bdcom: { name: 'BDCOM', description: 'BDCOM EPON/GPON OLT Commands', color: '#00ff88', model: 'GP3600/P3310 Series' },
  cdata: { name: 'C-DATA', description: 'C-DATA GPON OLT Management', color: '#ffcc00', model: 'FD1608GS/FD1616GS' },
  ecom: { name: 'ECOM', description: 'ECOM OLT Command Reference', color: '#ff6b35', model: 'EC-OLT Series' },
  hsgq: { name: 'HSGQ', description: 'HSGQ OLT Management Guide', color: '#8b5cf6', model: 'HS-OLT Series' },
  dbc: { name: 'DBC', description: 'DBC OLT Command Center', color: '#00d4ff', model: 'DBC-GPON Series' },
  corelink: { name: 'CoreLink', description: 'CoreLink OLT Command Library', color: '#00ff88', model: 'CL-OLT Series' },
};

interface CommandCardProps {
  cmd: Command;
  expanded: boolean;
  onToggle: () => void;
}

function CommandCard({ cmd, expanded, onToggle }: CommandCardProps) {
  return (
    <div
      className="glass-card-dark cyber-border cyber-border-hover cursor-pointer transition-all duration-300 overflow-hidden"
      onClick={onToggle}
    >
      <div className="p-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="text-sm font-semibold text-slate-200">{cmd.name}</span>
              <span className="tag bg-cyan-500/10 text-cyan-400">{cmd.category}</span>
            </div>
            <p className="text-xs text-slate-500">{cmd.purpose}</p>
          </div>
          <div className="flex items-center gap-1.5 flex-shrink-0">
            <FavoriteButton id={cmd.id} />
            <CopyButton text={cmd.command} commandId={cmd.id} vendor={cmd.vendor} />
            <button
              onClick={(e) => { e.stopPropagation(); onToggle(); }}
              className="p-1.5 text-slate-500 hover:text-cyan-400 transition-colors"
            >
              {expanded ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
            </button>
          </div>
        </div>

        {/* Command preview */}
        <div className="mt-3 command-block text-xs truncate" onClick={(e) => e.stopPropagation()}>
          <span className="text-slate-500 mr-2">#</span>
          {cmd.command}
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-1 mt-2">
          {cmd.tags.map((tag) => (
            <span key={tag} className="tag bg-slate-800 text-slate-500 flex items-center gap-1">
              <Tag size={9} />
              {tag}
            </span>
          ))}
        </div>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-cyan-500/10 p-4 space-y-3 animate-fade-in-up">
          <div>
            <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
              <Terminal size={12} />
              Full Command
            </p>
            <div className="command-block text-xs whitespace-pre-wrap">
              {cmd.command}
            </div>
          </div>

          {cmd.exampleOutput && (
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Example Output</p>
              <div className="command-block text-xs whitespace-pre-wrap text-emerald-400">
                {cmd.exampleOutput}
              </div>
            </div>
          )}

          {cmd.notes && (
            <div>
              <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-1">Notes</p>
              <p className="text-xs text-slate-400">{cmd.notes}</p>
            </div>
          )}

          <div className="flex items-center gap-3 pt-2">
            <CopyButton text={cmd.command} commandId={cmd.id} vendor={cmd.vendor} size="md" />
            <span className="text-xs text-slate-600">ID: {cmd.id}</span>
          </div>
        </div>
      )}
    </div>
  );
}

export default function VendorPage() {
  const { vendor } = useParams<{ vendor: string }>();
  const meta = vendorMeta[vendor || ''] || { name: vendor?.toUpperCase(), description: '', color: '#00d4ff', model: '' };
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const { favorites } = useAppStore();
  const [showFavOnly, setShowFavOnly] = useState(false);

  const commands = useMemo(() => {
    return allCommands.filter((c) => {
      const vendorMatch = c.vendor.toLowerCase() === (vendor || '').toLowerCase() ||
        c.vendor === meta.name;
      const categoryMatch = selectedCategory === 'All' || c.category === selectedCategory;
      const searchMatch = !search ||
        c.name.toLowerCase().includes(search.toLowerCase()) ||
        c.command.toLowerCase().includes(search.toLowerCase()) ||
        c.purpose.toLowerCase().includes(search.toLowerCase()) ||
        c.tags.some((t) => t.toLowerCase().includes(search.toLowerCase()));
      const favMatch = !showFavOnly || favorites.includes(c.id);
      return vendorMatch && categoryMatch && searchMatch && favMatch;
    });
  }, [vendor, meta.name, selectedCategory, search, showFavOnly, favorites]);

  const categories = ['All', ...commandCategories.filter((cat) =>
    allCommands.some((c) => (c.vendor.toLowerCase() === vendor || c.vendor === meta.name) && c.category === cat)
  )];

  return (
    <div className="space-y-6 animate-fade-in-up">
      {/* Header */}
      <div className="glass-card-dark cyber-border p-6">
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: `${meta.color}15`, border: `1px solid ${meta.color}40` }}>
              <Server size={28} style={{ color: meta.color }} />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-slate-100">{meta.name} OLT</h1>
              <p className="text-sm text-slate-500 mt-0.5">{meta.description}</p>
              <span className="text-xs text-slate-600 font-mono">{meta.model}</span>
            </div>
          </div>
          <div className="text-right">
            <div className="text-2xl font-bold font-mono" style={{ color: meta.color }}>
              {commands.length}
            </div>
            <div className="text-xs text-slate-500">Commands</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder={`Search ${meta.name} commands...`}
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="input-cyber w-full pl-9"
          />
        </div>
        <button
          onClick={() => setShowFavOnly(!showFavOnly)}
          className={`cyber-button flex items-center gap-2 whitespace-nowrap ${showFavOnly ? 'bg-yellow-500/20 border-yellow-500/50 text-yellow-400' : ''}`}
        >
          <Filter size={14} />
          {showFavOnly ? 'All Commands' : 'Favorites Only'}
        </button>
      </div>

      {/* Category Tabs */}
      <div className="flex gap-2 overflow-x-auto scrollbar-hide pb-1">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-3 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap transition-all duration-200
              ${selectedCategory === cat
                ? 'bg-cyan-500/20 border border-cyan-500/50 text-cyan-400 shadow-[0_0_10px_rgba(0,212,255,0.2)]'
                : 'bg-dark-700/40 border border-white/5 text-slate-500 hover:text-slate-300 hover:border-white/10'
              }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Commands Grid */}
      {commands.length === 0 ? (
        <div className="glass-card-dark cyber-border p-12 text-center">
          <Server size={48} className="text-slate-700 mx-auto mb-4" />
          <p className="text-slate-500">No commands found</p>
          <p className="text-slate-600 text-sm mt-1">Try adjusting your search or filters</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {commands.map((cmd) => (
            <CommandCard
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
