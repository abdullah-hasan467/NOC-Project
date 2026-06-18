import { useState } from 'react';
import { Layers, Copy, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

function generateVlanCommands(vlanId: string, vendor: string) {
  const cmds: Record<string, Record<string, string>> = {
    VSOL: {
      'Show VLAN': `show vlan ${vlanId}`,
      'Create VLAN': `vlan ${vlanId}\n  name VLAN-${vlanId}\n  exit`,
      'Delete VLAN': `no vlan ${vlanId}`,
      'Bind VLAN': `vlan-bind ${vlanId} interface {INTERFACE}`,
      'Unbind VLAN': `no vlan-bind ${vlanId} interface {INTERFACE}`,
    },
    BDCOM: {
      'Show VLAN': `show vlan id ${vlanId}`,
      'Create VLAN': `vlan ${vlanId}\n exit`,
      'Delete VLAN': `no vlan ${vlanId}`,
      'Add Port': `interface vlan ${vlanId}\n  port {INTERFACE} mode access\n  exit`,
    },
    'C-DATA': {
      'Show VLAN': `show vlan ${vlanId}`,
      'Create VLAN': `vlan ${vlanId}\n  name VLAN-${vlanId}\n  exit`,
      'Port Mode': `interface {PORT}\n  vlan ${vlanId} mode access\n  exit`,
    },
    MikroTik: {
      'Add VLAN': `/interface vlan add name=vlan${vlanId} vlan-id=${vlanId} interface={INTERFACE}`,
      'Show VLAN': `/interface vlan print where vlan-id=${vlanId}`,
      'Remove VLAN': `/interface vlan remove [find vlan-id=${vlanId}]`,
      'Bridge VLAN': `/interface bridge vlan add bridge=bridge1 tagged={INTERFACE} vlan-ids=${vlanId}`,
    },
  };
  return cmds[vendor] || cmds['VSOL'];
}

export default function VlanTools() {
  const [vlanId, setVlanId] = useState('');
  const [vendor, setVendor] = useState('VSOL');
  const [generated, setGenerated] = useState<Record<string, string>>({});

  const generate = () => {
    const id = parseInt(vlanId);
    if (!vlanId || isNaN(id) || id < 1 || id > 4094) {
      toast.error('Enter a valid VLAN ID (1-4094)');
      return;
    }
    setGenerated(generateVlanCommands(vlanId, vendor));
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
          <Layers size={24} className="text-cyan-400" />
          VLAN Tools
        </h1>
        <p className="text-sm text-slate-500 mt-1">Generate VLAN management commands</p>
      </div>

      <div className="glass-card-dark cyber-border p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">VLAN ID</label>
            <input
              type="number"
              value={vlanId}
              onChange={(e) => setVlanId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && generate()}
              placeholder="e.g. 100"
              min="1" max="4094"
              className="input-cyber w-full font-mono"
            />
            <p className="text-xs text-slate-600 mt-1">Valid range: 1 – 4094</p>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Platform</label>
            <select value={vendor} onChange={(e) => setVendor(e.target.value)} className="input-cyber w-full">
              {['VSOL', 'BDCOM', 'C-DATA', 'MikroTik'].map((v) => (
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
