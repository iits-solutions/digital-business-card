"use client";

import { useState } from "react";
import { createClient } from "@supabase/supabase-js";
import { Image as ImageIcon, Upload, CheckCircle } from "lucide-react";

interface ImageUploaderProps {
  label: string;
  currentImage?: string | null;
}

export default function ImageUploader({
  label,
  currentImage,
}: ImageUploaderProps) {
  const [preview, setPreview] = useState(currentImage || "");
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState("");
  const [uploaded, setUploaded] = useState(false);

  const fieldName =
    label === "Profile Image"
      ? "profileImageUrl"
      : label === "Background Image"
      ? "backgroundImageUrl"
      : "companyLogoUrl";

  async function handleUpload(
    e: React.ChangeEvent<HTMLInputElement>
  ) {
    const file = e.target.files?.[0];

    if (!file) return;

    setError("");
    setUploaded(false);

    if (!file.type.startsWith("image/")) {
      setError("Please select a valid image file.");
      return;
    }

    setUploading(true);

    try {
      const supabase = createClient(
        process.env.NEXT_PUBLIC_SUPABASE_URL!,
        process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!
      );

      const fileName = `${Date.now()}-${file.name}`;

      const { error: uploadError } = await supabase.storage
        .from("profiles")
        .upload(fileName, file);

      if (uploadError) {
        throw uploadError;
      }

      const { data } = supabase.storage
        .from("profiles")
        .getPublicUrl(fileName);

      setPreview(data.publicUrl);
      setUploaded(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Image upload failed. Please try again."
      );
    } finally {
      setUploading(false);
      e.target.value = "";
    }
  }

  return (
    <div className="min-w-0 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="mb-3 text-sm font-semibold text-slate-800">
        {label}
      </h3>

      <div className="mb-4 flex h-44 items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-white">
        {preview ? (
          <img
            src={preview}
            alt={label}
            className={
              label === "Company Logo"
                ? "h-full w-full object-contain p-4"
                : "h-full w-full object-cover"
            }
          />
        ) : (
          <div className="flex flex-col items-center gap-2 text-slate-400">
            <ImageIcon size={32} strokeWidth={1.5} />
            <span className="text-xs">No image selected</span>
          </div>
        )}
      </div>

      <input
        type="hidden"
        name={fieldName}
        value={preview}
      />

      <label className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-semibold text-blue-600 transition hover:bg-blue-50 ${uploading ? "pointer-events-none opacity-60" : ""}`}>
        <Upload size={16} />

        {uploading
          ? "Uploading..."
          : preview
          ? "Change Image"
          : "Upload Image"}

        <input
          type="file"
          accept="image/*"
          onChange={handleUpload}
          disabled={uploading}
          className="sr-only"
        />
      </label>

      <div aria-live="polite">
        {uploaded && (
          <p className="mt-3 flex items-center gap-2 text-xs text-emerald-600">
            <CheckCircle size={15} />
            Uploaded. Save changes to apply.
          </p>
        )}

        {error && (
          <p className="mt-3 text-xs text-red-600">
            {error}
          </p>
        )}
      </div>

      <p className="mt-3 text-center text-xs text-slate-400">
        Select an image from your device.
      </p>
    </div>
  );
}
