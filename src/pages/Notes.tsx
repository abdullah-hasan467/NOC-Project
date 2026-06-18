import { useState } from 'react';
import { FileText, Plus, Trash2, Edit3, Save, X } from 'lucide-react';
import { useAppStore } from '../store/appStore';
import toast from 'react-hot-toast';

export default function Notes() {
  const { notes, addNote, updateNote, deleteNote } = useAppStore();
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editTitle, setEditTitle] = useState('');
  const [editContent, setEditContent] = useState('');

  const handleAdd = () => {
    if (!title.trim() || !content.trim()) {
      toast.error('Title and content are required');
      return;
    }
    addNote({ title: title.trim(), content: content.trim() });
    setTitle('');
    setContent('');
    toast.success('Note saved!');
  };

  const startEdit = (note: { id: string; title: string; content: string }) => {
    setEditingId(note.id);
    setEditTitle(note.title);
    setEditContent(note.content);
  };

  const saveEdit = () => {
    if (!editingId) return;
    updateNote(editingId, { title: editTitle, content: editContent });
    setEditingId(null);
    toast.success('Note updated!');
  };

  return (
    <div className="space-y-6 animate-fade-in-up">
      <div>
        <h1 className="text-2xl font-bold text-slate-100 flex items-center gap-3">
          <FileText size={24} className="text-cyan-400" />
          Engineer Notes
        </h1>
        <p className="text-sm text-slate-500 mt-1">Save notes, configs, and troubleshooting tips</p>
      </div>

      {/* Add note */}
      <div className="glass-card-dark cyber-border p-6 space-y-4">
        <h3 className="text-sm font-semibold text-slate-300 flex items-center gap-2">
          <Plus size={16} className="text-cyan-400" />
          New Note
        </h3>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Note title..."
          className="input-cyber w-full"
        />
        <textarea
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your note here... (commands, configs, tips)"
          rows={4}
          className="input-cyber w-full resize-none font-mono text-xs"
        />
        <button onClick={handleAdd} className="cyber-button-primary flex items-center gap-2">
          <Save size={14} />
          Save Note
        </button>
      </div>

      {/* Notes list */}
      {notes.length === 0 ? (
        <div className="glass-card-dark cyber-border p-12 text-center">
          <FileText size={48} className="text-slate-700 mx-auto mb-3" />
          <p className="text-slate-500">No notes yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {notes.map((note) => (
            <div key={note.id} className="glass-card-dark cyber-border p-4 group">
              {editingId === note.id ? (
                <div className="space-y-3">
                  <input
                    value={editTitle}
                    onChange={(e) => setEditTitle(e.target.value)}
                    className="input-cyber w-full text-sm"
                  />
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    rows={4}
                    className="input-cyber w-full text-xs font-mono resize-none"
                  />
                  <div className="flex gap-2">
                    <button onClick={saveEdit} className="cyber-button-primary flex items-center gap-1.5 text-xs py-1.5">
                      <Save size={12} />Save
                    </button>
                    <button onClick={() => setEditingId(null)} className="cyber-button flex items-center gap-1.5 text-xs py-1.5">
                      <X size={12} />Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h3 className="text-sm font-semibold text-slate-200">{note.title}</h3>
                    <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button
                        onClick={() => startEdit(note)}
                        className="p-1.5 text-slate-500 hover:text-cyan-400 transition-colors"
                      >
                        <Edit3 size={13} />
                      </button>
                      <button
                        onClick={() => { deleteNote(note.id); toast.success('Note deleted'); }}
                        className="p-1.5 text-slate-500 hover:text-red-400 transition-colors"
                      >
                        <Trash2 size={13} />
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 whitespace-pre-wrap font-mono leading-relaxed">
                    {note.content}
                  </p>
                  <p className="text-xs text-slate-700 mt-2">
                    {new Date(note.timestamp).toLocaleDateString()}
                  </p>
                </>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
