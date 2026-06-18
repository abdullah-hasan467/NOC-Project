import { useState } from 'react';
import { Copy, Check, Eye } from 'lucide-react';
import toast from 'react-hot-toast';
import { useAppStore } from '../../store/appStore';
import { useAuthStore } from '../../store/authStore';

interface CopyButtonProps {
  text: string;
  commandId?: string;
  vendor?: string;
  size?: 'sm' | 'md';
  className?: string;
}

export default function CopyButton({ text, commandId, vendor, size = 'sm', className = '' }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);
  const addRecentCommand = useAppStore((s) => s.addRecentCommand);
  const { user } = useAuthStore();
  const canExecute = user?.permissions.canExecuteCommands;

  const handleCopy = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!canExecute) {
      toast.error('Read-only mode - copying disabled');
      return;
    }
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      toast.success('Command copied!', {
        icon: '📋',
        style: {
          background: '#0a1628',
          color: '#00d4ff',
          border: '1px solid rgba(0,212,255,0.3)',
        },
        duration: 2000,
      });
      if (commandId && vendor) {
        addRecentCommand({ id: commandId, command: text, vendor });
      }
      setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('Copy failed');
    }
  };

  const iconSize = size === 'sm' ? 14 : 16;

  if (!canExecute) {
    return (
      <button
        onClick={(e) => { e.stopPropagation(); toast('View-only mode', { icon: '👁️' }); }}
        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium
          transition-all duration-200 ${className}
          bg-slate-500/10 text-slate-500 border border-slate-500/30 cursor-not-allowed`}
        title="View only (read-only mode)"
      >
        <Eye size={iconSize} />
        <span>View</span>
      </button>
    );
  }

  return (
    <button
      onClick={handleCopy}
      className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium
        transition-all duration-200 ${className}
        ${copied
          ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/40'
          : 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 hover:bg-cyan-500/20 hover:border-cyan-400'
        }`}
      title="Copy to clipboard"
    >
      {copied ? (
        <>
          <Check size={iconSize} />
          <span>Copied</span>
        </>
      ) : (
        <>
          <Copy size={iconSize} />
          <span>Copy</span>
        </>
      )}
    </button>
  );
}
