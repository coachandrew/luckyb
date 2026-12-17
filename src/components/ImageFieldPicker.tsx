import { useRef, useState, type ChangeEvent } from 'react';
import { Upload } from 'lucide-react';
import { CURATED_IMAGES } from '../data/seedData';
import { uploadAdminPhoto } from '../lib/firebase';
import { ResilientImage } from './ResilientImage';

interface ImageFieldPickerProps {
  label: string;
  value: string;
  onChange: (nextUrl: string) => void;
  folder: 'products' | 'site';
}

export function ImageFieldPicker({
  label,
  value,
  onChange,
  folder,
}: ImageFieldPickerProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [uploadError, setUploadError] = useState('');

  async function handleFileSelect(e: ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    setUploading(true);

    try {
      const downloadUrl = await uploadAdminPhoto(file, folder);
      onChange(downloadUrl);
    } catch (err) {
      const rawMsg = err instanceof Error ? err.message : String(err);
      if (rawMsg.includes('unauthorized') || rawMsg.includes('permission') || rawMsg.includes('storage/')) {
        setUploadError(
          'Firebase Storage upload was blocked. Enable Storage in Firebase Console (gen-lang-client-0117641443 → Storage) and allow authenticated writes, or paste a public HTTPS image URL below.'
        );
      } else {
        setUploadError(rawMsg || 'Photo upload failed.');
      }
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  }

  return (
    <div className="border border-slate-200 rounded-xl p-4 bg-slate-50/60 space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-xs font-semibold text-slate-800">{label}</span>
        <div>
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-900 text-white hover:bg-slate-800 disabled:opacity-50 transition-colors"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>{uploading ? 'Uploading...' : 'Upload Photo'}</span>
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-12 gap-4 items-center">
        <div className="sm:col-span-4 aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-white">
          <ResilientImage
            src={value}
            alt={label}
            fallbackTitle="No photo selected"
            className="w-full h-full object-cover"
          />
        </div>

        <div className="sm:col-span-8 space-y-2.5">
          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Built-in Studio Photo
            </label>
            <select
              value={CURATED_IMAGES.some((i) => i.url === value) ? value : ''}
              onChange={(e) => {
                if (e.target.value) onChange(e.target.value);
              }}
              className="w-full px-3 py-2 text-xs border border-slate-200 rounded-lg bg-white"
            >
              <option value="">-- Select from studio library or upload/paste --</option>
              {CURATED_IMAGES.map((img) => (
                <option key={img.url} value={img.url}>
                  {img.label}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium text-slate-600 mb-1">
              Image URL
            </label>
            <input
              type="text"
              maxLength={512}
              value={value}
              onChange={(e) => onChange(e.target.value)}
              placeholder="https://... or /src/assets/images/..."
              className="w-full px-3 py-2 text-xs font-mono border border-slate-200 rounded-lg bg-white"
            />
          </div>
        </div>
      </div>

      {uploadError && (
        <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-lg p-2.5 leading-relaxed">
          {uploadError}
        </p>
      )}
    </div>
  );
}
