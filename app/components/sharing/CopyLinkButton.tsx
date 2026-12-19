"use client";

import { Copy } from "lucide-react";

type CopyLinkButtonProps = {
  url: string;
};

export default function CopyLinkButton({
  url,
}: CopyLinkButtonProps) {
  const handleCopy = async () => {
    const fullUrl = new URL(url, window.location.origin).toString();

    await navigator.clipboard.writeText(fullUrl);
    alert("Profile link copied.");
  };

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
    >
      <Copy size={16} className="text-blue-600" aria-hidden="true" />
      Copy Link
    </button>
  );
}