'use client';

import React, { useRef, useState } from 'react';
import { CheckCircle2, ImagePlus, Loader2, Trash2, Upload } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

interface ImageUploaderProps {
  folder: 'sliders' | 'sliders/desktop' | 'sliders/mobile' | 'products' | 'articles';
  label?: string;
  recommendedSize?: string;
  value: string;
  onChange: (url: string) => void;
}

export default function ImageUploader({
  folder,
  label = 'Upload Image (Supabase Storage)',
  recommendedSize,
  value,
  onChange,
}: ImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const isMobilePreview = folder === 'sliders/mobile';

  const uploadFile = async (file: File) => {
    setUploadError(null);

    if (!file.type.startsWith('image/')) {
      setUploadError('Please choose a valid image file (JPG, PNG, WebP, or AVIF).');
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      setUploadError('Image size must be 5 MB or smaller.');
      return;
    }

    setUploading(true);
    try {
      const supabase = createClient();
      const ext = file.name.split('.').pop()?.toLowerCase() || 'jpg';
      const safeBase = file.name
        .replace(/\.[^/.]+$/, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-|-$/g, '')
        .slice(0, 40);

      const filePath = `${folder}/${Date.now()}-${safeBase || 'asset'}.${ext}`;

      const { error } = await supabase.storage.from('media').upload(filePath, file, {
        cacheControl: '3600',
        upsert: true,
      });

      if (error) {
        setUploadError(error.message);
        return;
      }

      const { data: publicUrlData } = supabase.storage.from('media').getPublicUrl(filePath);
      if (publicUrlData?.publicUrl) {
        onChange(publicUrlData.publicUrl);
      }
    } catch {
      setUploadError('Failed to upload image to Supabase bucket. Please try again.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    await uploadFile(file);
  };

  const handleDrop = async (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);
    if (uploading) return;
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await uploadFile(file);
    }
  };

  return (
    <div className="flex flex-col gap-2.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[13px] font-semibold text-[#172B45]">{label}</span>
          {recommendedSize && (
            <span className="px-2.5 py-0.5 rounded-full bg-[#EAF5FF] border border-[#BFDBFE] text-[11px] font-semibold text-[#073B75]">
              Size: {recommendedSize}
            </span>
          )}
        </div>
        <span className="text-[11px] font-medium text-[#64748B]">
          Bucket: <code className="text-[#073B75] font-semibold">media/{folder}</code> · Max 5 MB
        </span>
      </div>

      <input
        ref={fileInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={handleFileChange}
        className="hidden"
      />

      {value ? (
        <div className="rounded-2xl border border-[#CBD5E1] bg-[#F4F8FC] p-3 flex flex-col sm:flex-row sm:items-center gap-4">
          <div
            className={`relative rounded-xl overflow-hidden border border-[#E2EAF2] bg-white shrink-0 ${
              isMobilePreview ? 'w-24 aspect-[4/5]' : 'w-full sm:w-44 aspect-[16/10]'
            }`}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={value} alt="Uploaded preview" className="w-full h-full object-cover" />
          </div>

          <div className="flex-1 min-w-0 flex flex-col gap-2">
            <div className="inline-flex items-center gap-1.5 text-[12px] font-semibold text-[#065F46]">
              <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Stored in Supabase Bucket</span>
            </div>
            {recommendedSize && (
              <span className="text-[12px] text-[#475569]">Recommended: {recommendedSize}</span>
            )}

            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                disabled={uploading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1266B3] text-white hover:bg-[#073B75] text-[12px] font-semibold transition-colors disabled:opacity-60"
              >
                {uploading ? (
                  <>
                    <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                    <span>Uploading...</span>
                  </>
                ) : (
                  <>
                    <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Replace Image</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={() => onChange('')}
                disabled={uploading}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2] text-[12px] font-semibold transition-colors disabled:opacity-60"
              >
                <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Remove</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        <div
          role="button"
          tabIndex={0}
          onClick={() => !uploading && fileInputRef.current?.click()}
          onKeyDown={(e) => {
            if ((e.key === 'Enter' || e.key === ' ') && !uploading) {
              e.preventDefault();
              fileInputRef.current?.click();
            }
          }}
          onDragOver={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setDragActive(true);
          }}
          onDragLeave={(e) => {
            e.preventDefault();
            e.stopPropagation();
            setDragActive(false);
          }}
          onDrop={handleDrop}
          className={`rounded-2xl border-2 border-dashed p-6 text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] ${
            dragActive
              ? 'border-[#1266B3] bg-[#EAF5FF]'
              : 'border-[#CBD5E1] bg-[#F4F8FC] hover:border-[#1266B3] hover:bg-[#EAF5FF]/50'
          }`}
        >
          <div className="w-10 h-10 rounded-2xl bg-white border border-[#E2EAF2] text-[#1266B3] flex items-center justify-center shadow-2xs">
            {uploading ? (
              <Loader2 className="w-5 h-5 animate-spin" aria-hidden="true" />
            ) : (
              <ImagePlus className="w-5 h-5" aria-hidden="true" />
            )}
          </div>
          <div className="flex flex-col gap-0.5">
            <span className="text-[14px] font-semibold text-[#172B45]">
              {uploading
                ? 'Uploading image to Supabase bucket...'
                : 'Click to choose an image or drag & drop here'}
            </span>
            {recommendedSize && (
              <span className="text-[12px] font-semibold text-[#1266B3]">
                Recommended resolution: {recommendedSize}
              </span>
            )}
            <span className="text-[12px] text-[#64748B]">
              JPG, PNG, WebP, or AVIF (up to 5 MB) — uploaded directly to Supabase Storage
            </span>
          </div>
        </div>
      )}

      {uploadError && (
        <p className="text-[12px] font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3.5 py-2">
          {uploadError}
        </p>
      )}
    </div>
  );
}
