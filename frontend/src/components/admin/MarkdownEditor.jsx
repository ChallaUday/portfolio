import { useRef, useState } from 'react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import { Bold, Italic, Heading2, Code, Link as LinkIcon, List, Eye, PenLine } from 'lucide-react';
export function MarkdownEditor({ value, onChange }) {
    const textareaRef = useRef(null);
    const [mode, setMode] = useState('write');
    const insertSnippet = (before, after = '') => {
        const el = textareaRef.current;
        if (!el)
            return;
        const start = el.selectionStart;
        const end = el.selectionEnd;
        const selected = value.slice(start, end);
        const next = `${value.slice(0, start)}${before}${selected || 'text'}${after}${value.slice(end)}`;
        onChange(next);
        setTimeout(() => {
            el.focus();
            el.setSelectionRange(start + before.length, start + before.length + (selected.length || 4));
        }, 0);
    };
    return (<div className="rounded-xl border border-[var(--border)] overflow-hidden bg-black/15 dark:bg-white/5">
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b border-[var(--border)]">
        <div className="flex items-center gap-1">
          {[
            { icon: Bold, label: 'Bold', fn: () => insertSnippet('**', '**') },
            { icon: Italic, label: 'Italic', fn: () => insertSnippet('*', '*') },
            { icon: Heading2, label: 'Heading', fn: () => insertSnippet('\n## ') },
            { icon: List, label: 'List', fn: () => insertSnippet('\n- ') },
            { icon: Code, label: 'Code', fn: () => insertSnippet('`', '`') },
            { icon: LinkIcon, label: 'Link', fn: () => insertSnippet('[', '](https://)') },
        ].map(({ icon: Icon, label, fn }) => (<button key={label} type="button" onClick={fn} className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--text-muted)] hover:text-[var(--text)]" title={label}>
              <Icon className="w-4 h-4"/>
            </button>))}
        </div>

        <div className="flex items-center gap-1 bg-black/20 rounded-lg p-0.5 text-xs">
          <button type="button" onClick={() => setMode('write')} className={`px-2.5 py-1 rounded-md flex items-center gap-1 ${mode === 'write' ? 'accent-bg text-slate-950 font-semibold' : ''}`}>
            <PenLine className="w-3.5 h-3.5"/> Write
          </button>
          <button type="button" onClick={() => setMode('preview')} className={`px-2.5 py-1 rounded-md flex items-center gap-1 ${mode === 'preview' ? 'accent-bg text-slate-950 font-semibold' : ''}`}>
            <Eye className="w-3.5 h-3.5"/> Preview
          </button>
        </div>
      </div>

      {mode === 'write' ? (<textarea ref={textareaRef} rows={12} value={value} onChange={(e) => onChange(e.target.value)} placeholder="Write your blog post in Markdown..." className="w-full p-4 bg-transparent text-sm font-mono-code focus:outline-none resize-y"/>) : (<div className="p-5 min-h-[260px] md-prose text-sm">
          {value ? <ReactMarkdown remarkPlugins={[remarkGfm]}>{value}</ReactMarkdown> : <p className="text-[var(--text-soft)]">Nothing to preview yet.</p>}
        </div>)}
    </div>);
}
