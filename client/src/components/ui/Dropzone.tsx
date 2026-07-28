import { useState, useCallback, useRef } from 'react';
import { Upload, FileText, X } from 'lucide-react';
import { cn } from '../utils';

interface DropzoneProps {
  onFileSelect: (file: File) => void;
  file: File | null;
  onClear: () => void;
  accept?: string;
  className?: string;
}

function Dropzone({ onFileSelect, file, onClear, accept = '.pdf,.docx,.txt', className }: DropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const droppedFile = e.dataTransfer.files[0];
      if (droppedFile) onFileSelect(droppedFile);
    },
    [onFileSelect],
  );

  const handleClick = () => inputRef.current?.click();

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selected = e.target.files?.[0];
    if (selected) onFileSelect(selected);
  };

  if (file) {
    return (
      <div className={cn('flex items-center justify-between p-4 bg-paper-surface border border-accent-sage-border rounded-[var(--radius-lg)] shadow-paper', className)}>
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex-shrink-0 w-9 h-9 rounded-[var(--radius-md)] bg-accent-sage-subtle flex items-center justify-center">
            <FileText className="w-4 h-4 text-accent-sage" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink truncate">{file.name}</p>
            <p className="text-xs font-mono text-ink-tertiary">{(file.size / 1024).toFixed(1)} KB</p>
          </div>
        </div>
        <button
          onClick={onClear}
          className="flex-shrink-0 p-1.5 text-ink-tertiary hover:text-accent-clay hover:bg-accent-clay-bg rounded-[var(--radius-sm)] transition-colors cursor-pointer"
          aria-label="Remove file"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    );
  }

  return (
    <div
      className={cn(
        'relative flex flex-col items-center justify-center gap-3 p-8 border border-dashed rounded-[var(--radius-lg)] cursor-pointer transition-all duration-200',
        isDragging
          ? 'border-accent-sage bg-accent-sage-subtle'
          : 'border-border-strong bg-paper-subtle hover:border-accent-sage hover:bg-paper-surface',
        className,
      )}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      onClick={handleClick}
      role="button"
      tabIndex={0}
      aria-label="Upload file"
      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') handleClick(); }}
    >
      <div className={cn(
        'w-10 h-10 rounded-full flex items-center justify-center transition-colors',
        isDragging ? 'bg-accent-sage-subtle text-accent-sage' : 'bg-paper-surface text-ink-muted border border-border-hairline',
      )}>
        <Upload className="w-4 h-4" />
      </div>
      <div className="text-center">
        <p className="text-sm text-ink-muted">
          <span className="font-medium text-ink">Click to upload document</span> or drag & drop
        </p>
        <p className="text-xs text-ink-tertiary font-mono mt-1">Accepts PDF, DOCX, or TXT notes</p>
      </div>
      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept={accept}
        onChange={handleChange}
      />
    </div>
  );
}

export { Dropzone };
