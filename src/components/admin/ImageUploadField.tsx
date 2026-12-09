import { useRef, useState, type ChangeEvent } from 'react';
import { CloudUpload, Image as ImageIcon, Link2, Trash2 } from 'lucide-react';
import { mediaService } from '../../services/mediaService';

interface ImageUploadFieldProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder?: string;
  helperText?: string;
}

export function ImageUploadField({
  label,
  value,
  onChange,
  folder = 'portfolio',
  helperText,
}: ImageUploadFieldProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleFileChange = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setError(null);
    setUploading(true);
    try {
      const result = await mediaService.uploadImage(file, folder);
      onChange(result.url);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : '이미지 업로드 중 오류가 발생했습니다.',
      );
    } finally {
      setUploading(false);
      if (inputRef.current) {
        inputRef.current.value = '';
      }
    }
  };

  return (
    <div className="space-y-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <label className="block font-display text-xs font-bold tracking-widest text-kl-navy uppercase">
          {label}
        </label>
        <span className="border border-kl-border bg-kl-surface px-2 py-0.5 font-mono-num text-[10px] font-semibold text-kl-muted">
          MEDIA: {mediaService.providerName === 'CLOUDINARY' ? 'CLOUDINARY' : 'LOCAL PREVIEW (CLOUDINARY READY)'}
        </span>
      </div>

      <div className="grid gap-4 sm:grid-cols-12">
        {/* Preview Box */}
        <div className="sm:col-span-5">
          <div className="relative flex h-36 w-full items-center justify-center overflow-hidden border border-kl-border bg-kl-navy-deep/5">
            {value ? (
              <>
                <img
                  src={value}
                  alt={label}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => onChange('')}
                  aria-label="이미지 제거"
                  className="absolute right-2 top-2 inline-flex items-center gap-1 bg-kl-navy-deep/85 px-2 py-1 text-[11px] font-bold text-white transition-colors hover:bg-kl-red"
                >
                  <Trash2 className="h-3 w-3" />
                  제거
                </button>
              </>
            ) : (
              <div className="flex flex-col items-center gap-1.5 text-kl-muted">
                <ImageIcon className="h-7 w-7 opacity-40" />
                <span className="font-mono-num text-[11px]">NO IMAGE SET</span>
              </div>
            )}
          </div>
        </div>

        {/* Upload Button + URL Input */}
        <div className="flex flex-col justify-between gap-3 sm:col-span-7">
          <div>
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              onChange={handleFileChange}
              className="hidden"
            />
            <button
              type="button"
              disabled={uploading}
              onClick={() => inputRef.current?.click()}
              className="inline-flex w-full items-center justify-center gap-2 border border-dashed border-kl-blue bg-kl-blue/5 px-4 py-3 text-xs font-bold text-kl-navy transition-colors hover:border-kl-navy hover:bg-kl-blue/10 disabled:opacity-60"
            >
              <CloudUpload className="h-4 w-4 text-kl-blue" />
              {uploading ? '이미지 처리 중...' : '이미지 파일 업로드 (최대 5MB)'}
            </button>
          </div>

          <div>
            <div className="relative">
              <Link2 className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-kl-muted" />
              <input
                type="url"
                value={value}
                onChange={(e) => onChange(e.target.value)}
                placeholder="또는 이미지 URL 직접 입력 (https://...)"
                className="w-full border border-kl-border bg-kl-surface/60 py-2.5 pl-9 pr-3 text-xs text-kl-ink focus:border-kl-navy focus:bg-white"
              />
            </div>
            {helperText && (
              <p className="mt-1.5 text-[11px] text-kl-muted">{helperText}</p>
            )}
          </div>
        </div>
      </div>

      {error && (
        <p className="border-l-2 border-kl-red bg-kl-red/10 px-3 py-1.5 text-xs font-medium text-kl-red-deep">
          {error}
        </p>
      )}
    </div>
  );
}
