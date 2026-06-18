import { useState } from 'react';
import { Zap, Copy } from 'lucide-react';
import toast from 'react-hot-toast';

function generatePppoeCommands(username: string) {
  return {
    'Show Active Session': `/ppp active print where name="${username}"`,
    'Disconnect User': `/ppp active remove [find name="${username}"]`,
    'Disable Account': `/ppp secret disable [find name="${username}"]`,
    'Enable Account': `/ppp secret enable [find name="${username}"]`,
    'Remove Account': `/ppp secret remove [find name="${username}"]`,
    'Show Secret': `/ppp secret print where name="${username}"`,
    'Show Traffic': `/ppp active monitor [find name="${username}"] once`,
  };
}

export default function PppoeTools() {
  const [username, setUsername] = useState('');
  const [generated, setGenerated] = useState<Record<string, string>>({});

  const generate = () => {
    if (!username.trim()) { toast.error('Enter a PPPoE username'); return; }
    setGenerated(generatePppoeCommands(username.trim()));
  };

  const copyAll = async () => {
    const text = Object.entries(generated).map(([k, v]) => `# ${k}\n${v}`).join('\n\n');
    await navigator.clipboard.writeText(text);
    toast.success('All commands copied!');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
          <Zap size={24} className="text-cyan-400" />
          PPPoE Tools
        </h1>
        <p className="text-sm text-slate-500 mt-1">Generate PPPoE management commands (MikroTik)</p>
      </div>

      <div className="glass-card-dark cyber-border p-6">
        <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">PPPoE Username</label>
        <div className="flex gap-3">
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && generate()}
            placeholder="e.g. user@isp.net"
            className="input-cyber flex-1"
          />
          <button onClick={generate} className="cyber-button-primary flex items-center gap-2">
            <Zap size={16} />Generate
          </button>
          {Object.keys(generated).length > 0 && (
            <button onClick={copyAll} className="cyber-button flex items-center gap-2">
              <Copy size={14} />Copy All
            </button>
          )}
        </div>
      </div>

      {Object.keys(generated).length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {Object.entries(generated).map(([name, cmd]) => (
            <div key={name} className="glass-card-dark cyber-border cyber-border-hover p-4">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-semibold text-slate-200">{name}</span>
                <button onClick={async () => { await navigator.clipboard.writeText(cmd); toast.success('Copied!'); }}
                  className="cyber-button flex items-center gap-1.5 text-xs">
                  <Copy size={12} />Copy
                </button>
              </div>
              <div className="command-block text-xs">{cmd}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
