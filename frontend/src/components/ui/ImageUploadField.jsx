import { useRef, useState } from 'react';
import { Upload, X, FileText, Loader2 } from 'lucide-react';
import { toast } from 'sonner';
import { getApiError, uploadAdminFile } from '../../lib/api';
export function ImageUploadField({ label, value, onChange, accept = 'image/*', isDocument = false, hint, }) {
    const inputRef = useRef(null);
    const [uploading, setUploading] = useState(false);
    const handleFile = async (file) => {
        setUploading(true);
        try {
            const res = await uploadAdminFile(file);
            onChange(res.url);
            toast.success('File uploaded successfully');
        }
        catch (err) {
            toast.error(getApiError(err));
        }
        finally {
            setUploading(false);
        }
    };
    return (<div className="space-y-2">
      <label className="block text-sm font-medium">{label}</label>
      <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
        {value && !isDocument && (<div className="relative w-16 h-16 rounded-xl overflow-hidden border border-[var(--border)] shrink-0">
            <img src={value} alt={label} className="w-full h-full object-cover"/>
            <button type="button" onClick={() => onChange('')} className="absolute top-0.5 right-0.5 p-1 rounded-md bg-black/70 text-white hover:bg-rose-500" aria-label="Clear image">
              <X className="w-3 h-3"/>
            </button>
          </div>)}
        {value && isDocument && (<div className="flex items-center gap-2 px-3 py-2 rounded-xl border border-[var(--border)] text-xs">
            <FileText className="w-4 h-4 accent-text shrink-0"/>
            <a href={value} target="_blank" rel="noreferrer" className="hover:underline truncate max-w-[160px]">
              Current file
            </a>
            <button type="button" onClick={() => onChange('')} className="hover:text-rose-400">
              <X className="w-3.5 h-3.5"/>
            </button>
          </div>)}

        <div className="flex-1 w-full flex gap-2">
          <input type="text" value={value} onChange={(e) => onChange(e.target.value)} placeholder={isDocument ? 'Paste URL or upload PDF...' : 'Paste image URL or upload...'} className="flex-1 px-3.5 py-2.5 rounded-xl bg-black/15 dark:bg-white/5 border border-[var(--border)] text-sm focus:outline-none focus:border-[var(--accent)]"/>
          <input ref={inputRef} type="file" accept={accept} className="hidden" onChange={(e) => {
            const f = e.target.files?.[0];
            if (f)
                handleFile(f);
            e.target.value = '';
        }}/>
          <button type="button" disabled={uploading} onClick={() => inputRef.current?.click()} className="px-3.5 py-2.5 rounded-xl border border-[var(--border)] hover:bg-white/10 text-sm font-medium flex items-center gap-2 shrink-0 disabled:opacity-60">
            {uploading ? <Loader2 className="w-4 h-4 animate-spin"/> : <Upload className="w-4 h-4"/>}
            Upload
          </button>
        </div>
      </div>
      {hint && <p className="text-xs text-[var(--text-soft)]">{hint}</p>}
    </div>);
}
