import { Network, Github, Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-cyan-500/20 bg-dark-800/50 backdrop-blur-sm mt-auto">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 px-6 py-4">
        <div className="flex items-center gap-2 text-slate-500 text-xs">
          <Network size={14} className="text-cyan-500" />
          <span>ISP NOC Command Center Pro</span>
          <span className="text-slate-600">•</span>
          <span>v2.0.0</span>
        </div>
        <div className="flex items-center gap-1.5 text-slate-600 text-xs">
          <span>Built with</span>
          <Heart size={12} className="text-red-500" />
          <span>for NOC Engineers</span>
        </div>
        <div className="flex items-center gap-2 text-xs">
          <span className="flex items-center gap-1.5 text-emerald-500">
            <span className="status-online" />
            <span>All Systems Operational</span>
          </span>
        </div>
      </div>
    </footer>
  );
}
