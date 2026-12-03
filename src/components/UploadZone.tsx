import { useState, type DragEvent } from 'react';
import { Upload, Loader2, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { useUpload } from '../hooks/useUpload';

export function UploadZone() {
  const { inputRef, isUploading, uploadError, uploadSuccess, onDrop, onChange, openPicker } = useUpload();
  const [isDragging, setIsDragging] = useState(false);

  function handleDragOver(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(true);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    setIsDragging(false);
    onDrop(e);
  }

  return (
    <div>
      <input ref={inputRef} type="file" accept=".pdf,.txt" className="hidden" onChange={onChange} />

      <div
        onDragOver={handleDragOver}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
        onClick={isUploading ? undefined : openPicker}
        role={isUploading ? undefined : 'button'}
        tabIndex={isUploading ? undefined : 0}
        aria-label="Upload document — drag and drop or click to browse"
        onKeyDown={e => !isUploading && e.key === 'Enter' && openPicker()}
        className="rounded-2xl p-8 text-center transition-all"
        style={{
          border: `2px dashed ${isDragging ? '#6366f1' : isUploading ? '#3a3a55' : '#2a2a40'}`,
          background: isDragging ? 'rgba(99,102,241,0.06)' : '#13131f',
          cursor: isUploading ? 'default' : 'pointer',
        }}
      >
        <div className="flex flex-col items-center gap-3">
          {/* Icon area */}
          <div
            className="w-14 h-14 rounded-2xl flex items-center justify-center transition-all"
            style={{
              background: isDragging
                ? 'rgba(99,102,241,0.2)'
                : isUploading
                ? 'rgba(99,102,241,0.08)'
                : 'linear-gradient(135deg, #1e1e40, #2a1a4a)',
            }}
          >
            {isUploading ? (
              <Loader2 size={24} style={{ color: '#6366f1' }} className="animate-spin" />
            ) : isDragging ? (
              <Upload size={24} style={{ color: '#6366f1' }} />
            ) : (
              <FileText size={24} style={{ color: '#8b5cf6' }} />
            )}
          </div>

          {/* Text */}
          <div>
            <p className="font-semibold text-white">
              {isUploading ? 'Uploading…' : isDragging ? 'Drop to upload' : 'Drop your file here'}
            </p>
            <p className="text-sm mt-1" style={{ color: '#4b4b6a' }}>
              {isUploading
                ? 'Processing and indexing your document'
                : 'or click to browse · PDF or TXT · max 10 MB'}
            </p>
          </div>

          {/* Supported formats */}
          {!isUploading && !isDragging && (
            <div className="flex items-center gap-2 mt-1">
              {[
                { label: 'PDF', color: '#f87171', bg: 'rgba(248,113,113,0.1)' },
                { label: 'TXT', color: '#a5b4fc', bg: 'rgba(99,102,241,0.1)' },
              ].map(({ label, color, bg }) => (
                <span
                  key={label}
                  className="text-xs px-2 py-0.5 rounded-md font-mono font-medium"
                  style={{ background: bg, color }}
                >
                  .{label.toLowerCase()}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Status messages */}
      {uploadError && (
        <div className="mt-3 flex items-center gap-2 text-sm px-3 py-2.5 rounded-xl"
          style={{ background: 'rgba(248,113,113,0.08)', border: '1px solid rgba(248,113,113,0.2)', color: '#f87171' }}>
          <AlertCircle size={14} className="flex-shrink-0" />
          {uploadError}
        </div>
      )}
      {uploadSuccess && (
        <div className="mt-3 flex items-center gap-2 text-sm px-3 py-2.5 rounded-xl"
          style={{ background: 'rgba(52,211,153,0.08)', border: '1px solid rgba(52,211,153,0.2)', color: '#34d399' }}>
          <CheckCircle2 size={14} className="flex-shrink-0" />
          {uploadSuccess}
        </div>
      )}
    </div>
  );
}
