import { useState } from 'react';
import { BookOpen, ChevronRight, Network, Server, Wifi, Layers, Link, AlertTriangle, Zap, Cable, Cpu } from 'lucide-react';
import { docSections } from '../data/documentation';

const iconMap: Record<string, React.ReactNode> = {
  Network: <Network size={20} />,
  Server: <Server size={20} />,
  Wifi: <Wifi size={20} />,
  Layers: <Layers size={20} />,
  Link: <Link size={20} />,
  AlertTriangle: <AlertTriangle size={20} />,
  Zap: <Zap size={20} />,
  Cable: <Cable size={20} />,
  Router: <Cpu size={20} />,
};

const categoryColors: Record<string, string> = {
  Technology: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/30',
  Hardware: 'text-blue-400 bg-blue-500/10 border-blue-500/30',
  Networking: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/30',
  Protocols: 'text-purple-400 bg-purple-500/10 border-purple-500/30',
  Troubleshooting: 'text-red-400 bg-red-500/10 border-red-500/30',
  MikroTik: 'text-orange-400 bg-orange-500/10 border-orange-500/30',
};

function renderMarkdown(text: string) {
  const lines = text.split('\n');
  const elements: React.ReactNode[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.startsWith('# ')) {
      elements.push(<h1 key={i} className="text-xl font-bold text-cyan-400 mb-4 mt-2">{line.slice(2)}</h1>);
    } else if (line.startsWith('## ')) {
      elements.push(<h2 key={i} className="text-base font-semibold text-slate-200 mb-2 mt-4 border-b border-cyan-500/20 pb-1">{line.slice(3)}</h2>);
    } else if (line.startsWith('### ')) {
      elements.push(<h3 key={i} className="text-sm font-semibold text-slate-300 mb-1 mt-3">{line.slice(4)}</h3>);
    } else if (line.startsWith('```')) {
      const codeLines: string[] = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={i} className="command-block text-xs overflow-x-auto my-3 whitespace-pre">
          {codeLines.join('\n')}
        </pre>
      );
    } else if (line.startsWith('| ')) {
      const tableLines: string[] = [line];
      i++;
      while (i < lines.length && lines[i].startsWith('|')) {
        tableLines.push(lines[i]);
        i++;
      }
      const headers = tableLines[0].split('|').filter(Boolean).map((h) => h.trim());
      const rows = tableLines.slice(2).map((r) => r.split('|').filter(Boolean).map((c) => c.trim()));
      elements.push(
        <div key={i} className="overflow-x-auto my-3">
          <table className="w-full text-xs border-collapse">
            <thead>
              <tr>
                {headers.map((h, hi) => (
                  <th key={hi} className="px-3 py-2 text-left text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 font-semibold">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="hover:bg-white/5 transition-colors">
                  {row.map((cell, ci) => (
                    <td key={ci} className="px-3 py-2 text-slate-400 border border-white/5">{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    } else if (line.startsWith('- ') || line.startsWith('* ')) {
      elements.push(
        <li key={i} className="flex items-start gap-2 text-sm text-slate-400 py-0.5">
          <span className="text-cyan-500 mt-1">•</span>
          <span>{line.slice(2)}</span>
        </li>
      );
    } else if (line.startsWith('  - ') || line.startsWith('  * ')) {
      elements.push(
        <li key={i} className="flex items-start gap-2 text-sm text-slate-500 py-0.5 ml-4">
          <span className="text-slate-600 mt-1">◦</span>
          <span>{line.slice(4)}</span>
        </li>
      );
    } else if (line.match(/^\d+\. /)) {
      elements.push(
        <li key={i} className="text-sm text-slate-400 py-0.5 list-decimal list-inside">
          {line.replace(/^\d+\. /, '')}
        </li>
      );
    } else if (line === '') {
      elements.push(<div key={i} className="h-2" />);
    } else {
      const formatted = line
        .replace(/\*\*(.*?)\*\*/g, '<strong class="text-slate-200 font-semibold">$1</strong>')
        .replace(/`(.*?)`/g, '<code class="px-1.5 py-0.5 bg-cyan-500/10 text-cyan-300 rounded text-xs font-mono">$1</code>');
      elements.push(
        <p key={i} className="text-sm text-slate-400 leading-relaxed"
          dangerouslySetInnerHTML={{ __html: formatted }} />
      );
    }
    i++;
  }
  return elements;
}

export default function Documentation() {
  const [selectedDoc, setSelectedDoc] = useState(docSections[0]);
  const [searchQuery, setSearchQuery] = useState('');

  const filtered = docSections.filter((d) =>
    !searchQuery ||
    d.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
    d.content.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-4 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
          <BookOpen size={24} className="text-cyan-400" />
          GPON Documentation Center
        </h1>
        <p className="text-sm text-slate-500 mt-1">ISP network engineering reference library</p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6" style={{ minHeight: 'calc(100vh - 220px)' }}>
        {/* Sidebar */}
        <div className="lg:w-72 flex-shrink-0 space-y-3">
          <input
            type="text"
            placeholder="Search documentation..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input-cyber w-full"
          />
          <div className="space-y-1.5">
            {filtered.map((doc) => (
              <button
                key={doc.id}
                onClick={() => setSelectedDoc(doc)}
                className={`w-full text-left p-3 rounded-xl border transition-all duration-200
                  ${selectedDoc.id === doc.id
                    ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-300'
                    : 'glass-card-dark border-white/5 text-slate-400 hover:border-cyan-500/20 hover:text-slate-200'
                  }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span>{iconMap[doc.icon] || <BookOpen size={16} />}</span>
                    <span className="text-sm font-medium">{doc.title}</span>
                  </div>
                  <ChevronRight size={14} className={`transition-transform ${selectedDoc.id === doc.id ? 'rotate-90' : ''}`} />
                </div>
                <span className={`text-xs mt-1 px-2 py-0.5 rounded-full border inline-block ${categoryColors[doc.category] || 'text-slate-500 bg-slate-500/10 border-slate-500/30'}`}>
                  {doc.category}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 glass-card-dark cyber-border p-6 overflow-y-auto max-h-screen">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-cyan-500/20">
            <div className="w-10 h-10 rounded-xl bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
              {iconMap[selectedDoc.icon] || <BookOpen size={20} />}
            </div>
            <div>
              <h2 className="text-lg font-bold text-slate-100">{selectedDoc.title}</h2>
              <span className={`text-xs px-2 py-0.5 rounded-full border ${categoryColors[selectedDoc.category] || ''}`}>
                {selectedDoc.category}
              </span>
            </div>
          </div>
          <div className="prose prose-invert max-w-none space-y-0.5">
            {renderMarkdown(selectedDoc.content)}
          </div>
        </div>
      </div>
    </div>
  );
}
