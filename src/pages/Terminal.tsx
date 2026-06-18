import { useState, useRef, useEffect } from 'react';
import { TerminalSquare, Send, Trash2 } from 'lucide-react';

const fakeResponses: Record<string, string> = {
  'help': `Available commands:
  show onu all          - List all ONU
  show system info      - System information
  show cpu              - CPU usage
  show memory           - Memory usage
  show vlan             - VLAN list
  ping <ip>             - Ping host
  clear                 - Clear terminal`,
  'show system info': `Hostname: NOC-OLT-01
Uptime: 45 days, 12 hours, 33 minutes
CPU Usage: 34%
Memory: 67% used (1.3GB / 2GB)
Temperature: 42°C
Firmware: v2.5.1-release
Serial: OLT-0001-2024`,
  'show cpu': `CPU Usage Statistics:
  Core 0: 28%
  Core 1: 31%
  Core 2: 22%
  Core 3: 19%
  Average: 34%`,
  'show memory': `Memory Statistics:
  Total: 2048 MB
  Used:  1372 MB (67%)
  Free:  676 MB (33%)
  Buffers: 128 MB
  Cached: 512 MB`,
  'show onu all': `ONU Status Summary:
  Online:      2847
  Offline:      143
  LOS:           27
  Dying Gasp:     8
  Total:        3025
  
  Recent Events:
  [14:23] ONU 1/1/45 came online
  [14:19] ONU 1/2/15 LOS detected
  [14:11] ONU 1/3/8 dying gasp`,
  'show vlan': `VLAN Database:
  ID    Name              Status  Ports
  1     default           active  all
  100   PPPoE-Internet    active  1/1-1/8
  200   IPTV              active  1/1-1/4
  300   VoIP              active  1/1-1/2
  999   Management        active  uplink`,
  'clear': 'CLEAR_TERMINAL',
};

interface TerminalLine {
  type: 'input' | 'output' | 'error' | 'system';
  text: string;
}

export default function Terminal() {
  const [input, setInput] = useState('');
  const [lines, setLines] = useState<TerminalLine[]>([
    { type: 'system', text: '╔══════════════════════════════════════════════════╗' },
    { type: 'system', text: '║  ISP NOC Command Center - CLI Simulator v2.0     ║' },
    { type: 'system', text: '║  Type "help" for available commands               ║' },
    { type: 'system', text: '╚══════════════════════════════════════════════════╝' },
    { type: 'system', text: '' },
  ]);
  const [history, setHistory] = useState<string[]>([]);
  const [histIdx, setHistIdx] = useState(-1);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [lines]);

  const runCommand = (cmd: string) => {
    const trimmed = cmd.trim().toLowerCase();
    if (!trimmed) return;

    setLines((prev) => [...prev, { type: 'input', text: `noc@olt-01:~$ ${cmd}` }]);
    setHistory((prev) => [cmd, ...prev.slice(0, 49)]);
    setHistIdx(-1);

    setTimeout(() => {
      if (fakeResponses[trimmed] === 'CLEAR_TERMINAL') {
        setLines([{ type: 'system', text: 'Terminal cleared.' }]);
        return;
      }

      const response = fakeResponses[trimmed] ||
        fakeResponses[trimmed.replace(/^(show|display) /, '')] ||
        `Command not found: "${cmd}"\nType "help" for available commands`;

      const isError = response.includes('not found');
      setLines((prev) => [
        ...prev,
        { type: isError ? 'error' : 'output', text: response },
        { type: 'system', text: '' },
      ]);
    }, 150);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      runCommand(input);
      setInput('');
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const idx = Math.min(histIdx + 1, history.length - 1);
      setHistIdx(idx);
      setInput(history[idx] || '');
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      const idx = Math.max(histIdx - 1, -1);
      setHistIdx(idx);
      setInput(idx === -1 ? '' : history[idx]);
    }
  };

  return (
    <div className="space-y-4 animate-fade-in-up">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
            <TerminalSquare size={24} className="text-cyan-400" />
            CLI Terminal Simulator
          </h1>
          <p className="text-sm text-slate-500 mt-1">Practice OLT/Router commands in a safe environment</p>
        </div>
        <button
          onClick={() => setLines([{ type: 'system', text: 'Terminal cleared.' }])}
          className="cyber-button flex items-center gap-2"
        >
          <Trash2 size={14} />
          Clear
        </button>
      </div>

      <div
        className="glass-card-dark cyber-border rounded-2xl overflow-hidden"
        style={{ height: 'calc(100vh - 260px)', minHeight: '400px' }}
        onClick={() => inputRef.current?.focus()}
      >
        {/* Terminal header */}
        <div className="flex items-center gap-2 px-4 py-3 border-b border-cyan-500/20 bg-dark-700/50">
          <div className="w-3 h-3 rounded-full bg-red-500 opacity-70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500 opacity-70" />
          <div className="w-3 h-3 rounded-full bg-emerald-500 opacity-70" />
          <span className="ml-3 text-xs text-slate-500 font-mono">noc@olt-01:~</span>
          <div className="ml-auto flex items-center gap-1.5">
            <div className="status-online animate-pulse" />
            <span className="text-xs text-emerald-400">Connected</span>
          </div>
        </div>

        {/* Output */}
        <div className="flex-1 overflow-y-auto p-4 font-mono text-xs space-y-0.5"
          style={{ height: 'calc(100% - 90px)' }}>
          {lines.map((line, i) => (
            <div key={i} className={`leading-relaxed whitespace-pre-wrap ${
              line.type === 'input' ? 'text-cyan-300' :
              line.type === 'output' ? 'text-emerald-400' :
              line.type === 'error' ? 'text-red-400' :
              'text-slate-500'
            }`}>
              {line.text}
            </div>
          ))}
          <div ref={bottomRef} />
        </div>

        {/* Input */}
        <div className="border-t border-cyan-500/20 px-4 py-3 flex items-center gap-2">
          <span className="text-cyan-400 font-mono text-xs flex-shrink-0">noc@olt-01:~$</span>
          <input
            ref={inputRef}
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            className="flex-1 bg-transparent text-xs font-mono text-slate-200 outline-none caret-cyan-400"
            placeholder="Type a command..."
            autoFocus
          />
          <button
            onClick={() => { runCommand(input); setInput(''); }}
            className="p-1.5 text-cyan-500 hover:text-cyan-300 transition-colors"
          >
            <Send size={14} />
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        {['help', 'show onu all', 'show system info', 'show cpu', 'show memory', 'show vlan'].map((cmd) => (
          <button
            key={cmd}
            onClick={() => { runCommand(cmd); }}
            className="px-3 py-1.5 rounded-lg text-xs font-mono bg-dark-700/60 border border-cyan-500/20
              text-slate-400 hover:text-cyan-300 hover:border-cyan-500/40 transition-all duration-200"
          >
            {cmd}
          </button>
        ))}
      </div>
    </div>
  );
}
