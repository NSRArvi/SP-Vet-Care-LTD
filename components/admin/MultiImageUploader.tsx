'use client';

import React, { useRef, useState } from 'react';
import { ArrowLeft, ImagePlus, Loader2, Star, Trash2, Upload } from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

function buildProductStoragePath(folder: string, fileName: string): string {
  const ext = fileName.split('.').pop()?.toLowerCase() || 'jpg';
  const safeBase = fileName
    .replace(/\.[^/.]+$/, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')
    .slice(0, 40);

  const uniqueRand = Math.random().toString(36).slice(2, 6);
  return `${folder}/${Date.now()}-${uniqueRand}-${safeBase || 'product'}.${ext}`;
}

interface MultiImageUploaderProps {
  folder: 'products';
  label?: string;
  maxImages?: number;
  values: string[];
  onChange: (urls: string[]) => void;
}

export default function MultiImageUploader({
  folder,
  label = 'Product Images (Up to 3)',
  maxImages = 3,
  values,
  onChange,
}: MultiImageUploaderProps) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const replaceInputRef = useRef<HTMLInputElement | null>(null);
  const [replacingIndex, setReplacingIndex] = useState<number | null>(null);
  const [uploading, setUploading] = useState(false);
  const [dragActive, setDragActive] = useState(false);
  const [uploadError, setUploadError] = useState<string | null>(null);

  const cleanValues = values.filter(Boolean).slice(0, maxImages);
  const remainingSlots = Math.max(0, maxImages - cleanValues.length);

  const uploadSingleToBucket = async (file: File): Promise<string> => {
    if (!file.type.startsWith('image/')) {
      throw new Error(`"${file.name}" is not a valid image (use JPG, PNG, WebP, or AVIF).`);
    }
    if (file.size > 5 * 1024 * 1024) {
      throw new Error(`"${file.name}" exceeds the 5 MB file size limit.`);
    }

    const supabase = createClient();
    const filePath = buildProductStoragePath(folder, file.name);

    const { error } = await supabase.storage.from('media').upload(filePath, file, {
      cacheControl: '3600',
      upsert: true,
    });

    if (error) {
      throw new Error(error.message);
    }

    const { data: publicUrlData } = supabase.storage.from('media').getPublicUrl(filePath);
    if (!publicUrlData?.publicUrl) {
      throw new Error('Could not resolve public URL from Supabase Storage.');
    }
    return publicUrlData.publicUrl;
  };

  const handleAddFiles = async (fileList: FileList | File[]) => {
    setUploadError(null);
    const incoming = Array.from(fileList);
    if (incoming.length === 0) return;

    if (remainingSlots <= 0) {
      setUploadError(`Maximum ${maxImages} images allowed per product.`);
      return;
    }

    const filesToUpload = incoming.slice(0, remainingSlots);
    if (incoming.length > remainingSlots) {
      setUploadError(
        `Only ${remainingSlots} slot${remainingSlots === 1 ? '' : 's'} remaining (max ${maxImages} images). Uploading first ${remainingSlots}.`
      );
    }

    setUploading(true);
    try {
      const uploadedUrls: string[] = [];
      for (const file of filesToUpload) {
        const url = await uploadSingleToBucket(file);
        uploadedUrls.push(url);
      }
      onChange([...cleanValues, ...uploadedUrls].slice(0, maxImages));
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Failed to upload product image.');
    } finally {
      setUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = '';
    }
  };

  const handleReplaceFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file || replacingIndex === null) return;

    setUploadError(null);
    setUploading(true);
    try {
      const newUrl = await uploadSingleToBucket(file);
      const next = [...cleanValues];
      next[replacingIndex] = newUrl;
      onChange(next);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : 'Failed to replace image.');
    } finally {
      setUploading(false);
      setReplacingIndex(null);
      if (replaceInputRef.current) replaceInputRef.current.value = '';
    }
  };

  const handleRemoveAt = (idx: number) => {
    const next = cleanValues.filter((_, i) => i !== idx);
    onChange(next);
  };

  const handleMakePrimary = (idx: number) => {
    if (idx <= 0 || idx >= cleanValues.length) return;
    const target = cleanValues[idx];
    const rest = cleanValues.filter((_, i) => i !== idx);
    onChange([target, ...rest]);
  };

  return (
    <div className="flex flex-col gap-3">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span className="text-[13px] font-semibold text-[#172B45]">{label}</span>
          <span className="px-2.5 py-0.5 rounded-full bg-[#EAF5FF] border border-[#BFDBFE] text-[11px] font-semibold text-[#073B75] tabular-nums">
            {cleanValues.length} / {maxImages} uploaded
          </span>
        </div>
        <span className="text-[11px] font-medium text-[#64748B]">
          Bucket: <code className="text-[#073B75] font-semibold">media/{folder}</code> · Max 3 images (5 MB each)
        </span>
      </div>

      {/* Hidden inputs */}
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={(e) => {
          if (e.target.files) void handleAddFiles(e.target.files);
        }}
        className="hidden"
      />
      <input
        ref={replaceInputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp,image/avif"
        onChange={handleReplaceFile}
        className="hidden"
      />

      {/* 3-Column Visual Slot Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
        {cleanValues.map((url, idx) => (
          <div
            key={`${url}-${idx}`}
            className={`rounded-2xl border p-2.5 flex flex-col gap-2.5 bg-[#F4F8FC] ${
              idx === 0 ? 'border-[#1266B3] ring-1 ring-[#1266B3]/20' : 'border-[#CBD5E1]'
            }`}
          >
            <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-white border border-[#E2EAF2]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={url}
                alt={`Product image ${idx + 1}`}
                className="w-full h-full object-contain p-1"
              />
              <span
                className={`absolute top-2 left-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold shadow-2xs ${
                  idx === 0
                    ? 'bg-[#073B75] text-white'
                    : 'bg-white/95 text-[#172B45] border border-[#E2EAF2]'
                }`}
              >
                {idx === 0 ? (
                  <>
                    <Star className="w-2.5 h-2.5 fill-current" aria-hidden="true" />
                    <span>Primary Cover</span>
                  </>
                ) : (
                  <span>Image #{idx + 1}</span>
                )}
              </span>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-1.5">
              {idx > 0 ? (
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => handleMakePrimary(idx)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white border border-[#CBD5E1] hover:border-[#1266B3] text-[11px] font-semibold text-[#073B75] transition-colors"
                >
                  <ArrowLeft className="w-3 h-3" aria-hidden="true" />
                  <span>Set Primary</span>
                </button>
              ) : (
                <span className="text-[11px] font-medium text-[#64748B] px-1">Shown on card</span>
              )}

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => {
                    setReplacingIndex(idx);
                    replaceInputRef.current?.click();
                  }}
                  title="Replace image"
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#1266B3] text-white hover:bg-[#073B75] text-[11px] font-semibold transition-colors disabled:opacity-60"
                >
                  <Upload className="w-3 h-3" aria-hidden="true" />
                  <span>Replace</span>
                </button>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => handleRemoveAt(idx)}
                  title="Remove image"
                  className="inline-flex items-center justify-center w-7 h-7 rounded-full border border-[#FECACA] bg-[#FEF2F2] text-[#991B1B] hover:bg-[#FEE2E2] transition-colors disabled:opacity-60"
                >
                  <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        ))}

        {/* Add Image Dropzone (visible only while < 3 images) */}
        {remainingSlots > 0 && (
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
            onDrop={(e) => {
              e.preventDefault();
              e.stopPropagation();
              setDragActive(false);
              if (!uploading && e.dataTransfer.files?.length) {
                void handleAddFiles(e.dataTransfer.files);
              }
            }}
            className={`rounded-2xl border-2 border-dashed p-5 min-h-[168px] text-center flex flex-col items-center justify-center gap-2 cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1266B3] ${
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
              <span className="text-[13px] font-semibold text-[#172B45]">
                {uploading
                  ? 'Uploading to Supabase...'
                  : cleanValues.length === 0
                    ? 'Add Primary Product Photo'
                    : `Add Image #${cleanValues.length + 1} (e.g. Leaflet / Box)`}
              </span>
              <span className="text-[11px] text-[#64748B]">
                {remainingSlots} slot{remainingSlots === 1 ? '' : 's'} left · JPG, PNG, WebP
              </span>
            </div>
          </div>
        )}
      </div>

      {uploadError && (
        <p className="text-[12px] font-medium text-[#991B1B] bg-[#FEF2F2] border border-[#FECACA] rounded-xl px-3.5 py-2">
          {uploadError}
        </p>
      )}
    </div>
  );
}
