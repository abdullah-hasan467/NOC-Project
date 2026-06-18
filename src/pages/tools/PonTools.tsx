import { useState } from 'react';
import { Radio, Copy, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

function generatePonCommands(ponId: string, vendor: string) {
  const cmds: Record<string, Record<string, string>> = {
    VSOL: {
      'PON Status': `show pon-port ${ponId}`,
      'ONU Count': `show onu count pon-port ${ponId}`,
      'Optical TX': `show pon-port tx-power ${ponId}`,
      'Enable PON': `pon-port ${ponId}\n  no shutdown\n  exit`,
      'Disable PON': `pon-port ${ponId}\n  shutdown\n  exit`,
      'Traffic Stats': `show pon-port statistics ${ponId}`,
    },
    BDCOM: {
      'Interface Info': `show interface epon ${ponId}`,
      'Enable': `interface epon ${ponId}\n  no shutdown\n  exit`,
      'Disable': `interface epon ${ponId}\n  shutdown\n  exit`,
      'Counters': `show interface epon ${ponId} counters`,
      'ONU Alarm': `show pon onu alarm interface epon ${ponId}`,
    },
  };
  return cmds[vendor] || cmds['VSOL'];
}

export default function PonTools() {
  const [ponId, setPonId] = useState('');
  const [vendor, setVendor] = useState('VSOL');
  const [generated, setGenerated] = useState<Record<string, string>>({});

  const generate = () => {
    if (!ponId.trim()) { toast.error('Enter a PON ID'); return; }
    setGenerated(generatePonCommands(ponId.trim(), vendor));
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
          <Radio size={24} className="text-cyan-400" />
          PON Tools
        </h1>
        <p className="text-sm text-slate-500 mt-1">Generate PON port management commands</p>
      </div>

      <div className="glass-card-dark cyber-border p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">PON Port</label>
            <input
              type="text"
              value={ponId}
              onChange={(e) => setPonId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && generate()}
              placeholder="e.g. 0/0/1"
              className="input-cyber w-full font-mono"
            />
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Vendor</label>
            <select value={vendor} onChange={(e) => setVendor(e.target.value)} className="input-cyber w-full">
              {['VSOL', 'BDCOM'].map((v) => (
                <option key={v} value={v} className="bg-dark-700">{v}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-4">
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
              <div className="command-block text-xs whitespace-pre-wrap">{cmd}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
