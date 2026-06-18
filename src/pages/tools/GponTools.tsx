import { useState } from 'react';
import { Radio, Copy, Zap, Network } from 'lucide-react';
import toast from 'react-hot-toast';

function generateGponCommands(ponId: string, vendor: string) {
  const cmds: Record<string, Record<string, string>> = {
    VSOL: {
      'PON Info': `show pon-port ${ponId}`,
      'ONU Count': `show onu count pon-port ${ponId}`,
      'ONU List': `show onu all pon-port ${ponId}`,
      'PON Statistics': `show pon-port statistics ${ponId}`,
      'PON TX Power': `show pon-port tx-power ${ponId}`,
      'Pending ONU': `show onu pending pon-port ${ponId}`,
    },
    BDCOM: {
      'Interface Info': `show interface epon ${ponId}`,
      'ONU List': `show pon onu state interface epon ${ponId}`,
      'Traffic Stats': `show interface epon ${ponId} counters`,
      'PON Alarms': `show pon onu alarm interface epon ${ponId}`,
    },
    'C-DATA': {
      'PON Status': `show gpon pon-port ${ponId}`,
      'ONU Status': `show gpon onu state pon ${ponId}`,
      'PON Stats': `show gpon statistics pon ${ponId}`,
      'Unregistered ONU': `show gpon onu unregistered pon ${ponId}`,
    },
  };
  return cmds[vendor] || cmds['VSOL'];
}

export default function GponTools() {
  const [ponId, setPonId] = useState('');
  const [vendor, setVendor] = useState('VSOL');
  const [generated, setGenerated] = useState<Record<string, string>>({});

  const generate = () => {
    if (!ponId.trim()) { toast.error('Enter a PON ID'); return; }
    setGenerated(generateGponCommands(ponId.trim(), vendor));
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
          <Network size={24} className="text-cyan-400" />
          GPON Tools
        </h1>
        <p className="text-sm text-slate-500 mt-1">Generate GPON/PON port management commands</p>
      </div>

      <div className="glass-card-dark cyber-border p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">PON Port ID</label>
            <input
              type="text"
              value={ponId}
              onChange={(e) => setPonId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && generate()}
              placeholder="e.g. 1/1 or 0/1"
              className="input-cyber w-full font-mono"
            />
            <p className="text-xs text-slate-600 mt-1">Format: slot/pon (e.g. 1/1)</p>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Vendor</label>
            <select value={vendor} onChange={(e) => setVendor(e.target.value)} className="input-cyber w-full">
              {['VSOL', 'BDCOM', 'C-DATA'].map((v) => (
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
