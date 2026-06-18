import { useState } from 'react';
import { Wifi, Copy, Zap } from 'lucide-react';
import toast from 'react-hot-toast';

function generateOnuCommands(onuId: string, vendor: string) {
  const cmds: Record<string, Record<string, string>> = {
    VSOL: {
      'Status': `show onu status ${onuId}`,
      'Optical Info': `show onu optical ${onuId}`,
      'Delete': `onu delete ${onuId}`,
      'Reboot': `onu reboot ${onuId}`,
      'Reset': `onu reset ${onuId}`,
      'Authorize': `onu authorize ${onuId} sn {SERIAL_NUMBER}`,
      'Rename': `onu rename ${onuId} name "{ONU_NAME}"`,
      'Bind': `onu bind ${onuId} mac {MAC_ADDRESS}`,
      'Distance': `show onu distance ${onuId}`,
    },
    BDCOM: {
      'Status': `show pon onu information interface epon ${onuId}`,
      'Optical Info': `show pon onu optical-info interface epon ${onuId}`,
      'Delete': `no pon-onu-mng epon ${onuId}`,
      'Reboot': `pon-onu-mng epon ${onuId} reset`,
      'Distance': `show pon onu distance interface epon ${onuId}`,
      'MAC Table': `show mac-address-table interface epon ${onuId}`,
    },
    'C-DATA': {
      'Status': `show gpon onu state pon ${onuId.split('/').slice(0, -1).join('/')} onu ${onuId.split('/').pop()}`,
      'Optical Info': `show gpon onu optical-info pon ${onuId.split('/').slice(0, -1).join('/')} onu ${onuId.split('/').pop()}`,
      'Delete': `no gpon onu pon ${onuId.split('/').slice(0, -1).join('/')} onu ${onuId.split('/').pop()}`,
      'Reboot': `gpon onu reboot pon ${onuId.split('/').slice(0, -1).join('/')} onu ${onuId.split('/').pop()}`,
    },
    ECOM: {
      'Status': `display ont info ${onuId}`,
      'Optical Info': `display ont optical-info ${onuId}`,
      'Reset': `ont reset ${onuId}`,
      'Active Alarms': `display alarm active ont ${onuId}`,
    },
  };
  return cmds[vendor] || cmds['VSOL'];
}

export default function OnuTools() {
  const [onuId, setOnuId] = useState('');
  const [vendor, setVendor] = useState('VSOL');
  const [generated, setGenerated] = useState<Record<string, string>>({});

  const generate = () => {
    if (!onuId.trim()) {
      toast.error('Please enter an ONU ID');
      return;
    }
    setGenerated(generateOnuCommands(onuId.trim(), vendor));
  };

  const copyAll = async () => {
    const text = Object.entries(generated)
      .map(([k, v]) => `# ${k}\n${v}`)
      .join('\n\n');
    await navigator.clipboard.writeText(text);
    toast.success('All commands copied!');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
          <Wifi size={24} className="text-cyan-400" />
          ONU Tools
        </h1>
        <p className="text-sm text-slate-500 mt-1">Generate ONU management commands</p>
      </div>

      <div className="glass-card-dark cyber-border p-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="md:col-span-2">
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">ONU ID</label>
            <input
              type="text"
              value={onuId}
              onChange={(e) => setOnuId(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && generate()}
              placeholder="e.g. 1/1/5 or 0/1/1:5"
              className="input-cyber w-full"
            />
            <p className="text-xs text-slate-600 mt-1">Format: slot/pon/onu (e.g. 1/1/5)</p>
          </div>
          <div>
            <label className="text-xs font-semibold text-slate-400 uppercase tracking-wider block mb-2">Vendor</label>
            <select
              value={vendor}
              onChange={(e) => setVendor(e.target.value)}
              className="input-cyber w-full"
            >
              {['VSOL', 'BDCOM', 'C-DATA', 'ECOM', 'HSGQ'].map((v) => (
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
                  onClick={async () => {
                    await navigator.clipboard.writeText(cmd);
                    toast.success('Copied!');
                  }}
                  className="cyber-button flex items-center gap-1.5 text-xs"
                >
                  <Copy size={12} />
                  Copy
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
