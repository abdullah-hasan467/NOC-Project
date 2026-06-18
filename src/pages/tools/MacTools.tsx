import { useState } from 'react';
import { Globe, Copy, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

function generateMacCommands(mac: string, vendor: string) {
  const cmds: Record<string, Record<string, string>> = {
    VSOL: {
      'Search MAC': `show mac address ${mac}`,
      'Delete MAC': `mac-address delete ${mac}`,
      'Clear Dynamic': `clear mac-address-table dynamic interface`,
      'Locate MAC': `show mac address-table address ${mac}`,
    },
    BDCOM: {
      'Search MAC': `show mac-address-table address ${mac}`,
      'Delete MAC': `clear mac-address-table dynamic address ${mac}`,
      'MAC Table': `show mac-address-table dynamic`,
      'Locate': `show mac-address-table address ${mac} detail`,
    },
    'C-DATA': {
      'Search MAC': `show mac address-table address ${mac}`,
      'Clear Dynamic MAC': `clear mac-address-table dynamic`,
      'Static MAC': `show mac address-table static`,
    },
    MikroTik: {
      'Find by MAC': `/ip arp print where mac-address="${mac}"`,
      'DHCP by MAC': `/ip dhcp-server lease print where mac-address="${mac}"`,
      'Hotspot by MAC': `/ip hotspot active print where mac-address="${mac}"`,
      'Remove ARP': `/ip arp remove [find mac-address="${mac}"]`,
    },
  };
  return cmds[vendor] || cmds['VSOL'];
}

export default function MacTools() {
  const [mac, setMac] = useState('');
  const [vendor, setVendor] = useState('VSOL');
  const [generated, setGenerated] = useState<Record<string, string>>({});

  const formatMac = (input: string) => {
    const clean = input.replace(/[^0-9a-fA-F]/g, '');
    const groups = clean.match(/.{1,2}/g) || [];
    return groups.slice(0, 6).join(':').toUpperCase();
  };

  const generate = () => {
    if (!mac.trim()) {
      toast.error('Please enter a MAC address');
      return;
    }
    setGenerated(generateMacCommands(mac.trim(), vendor));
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
          <Globe size={24} className="text-cyan-400" />
          MAC Tools
        </h1>
        <p className="text-sm text-slate-500 mt-1">Generate MAC address management commands</p>
      </div>

      <div className="glass-card-dark cyber-border p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">MAC Address</label>
            <input
              type="text"
              value={mac}
              onChange={(e) => setMac(formatMac(e.target.value))}
              onKeyDown={(e) => e.key === 'Enter' && generate()}
              placeholder="AA:BB:CC:DD:EE:FF"
              className="input-cyber w-full font-mono"
              maxLength={17}
            />
            <p className="text-xs text-slate-600 mt-1">Auto-formatted on input</p>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Platform</label>
            <select
              value={vendor}
              onChange={(e) => setVendor(e.target.value)}
              className="input-cyber w-full"
            >
              {['VSOL', 'BDCOM', 'C-DATA', 'MikroTik'].map((v) => (
                <option key={v} value={v} className="bg-dark-700">{v}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={generate} className="cyber-button-primary flex items-center gap-2">
            <Zap size={16} />
            Generate Commands
          </button>
          {Object.keys(generated).length > 0 && (
            <button onClick={copyAll} className="cyber-button flex items-center gap-2">
              <Copy size={14} />
              Copy All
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
                <button
                  onClick={async () => { await navigator.clipboard.writeText(cmd); toast.success('Copied!'); }}
                  className="cyber-button flex items-center gap-1.5 text-xs"
                >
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
