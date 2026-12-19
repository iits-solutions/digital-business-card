"use client";

import { Download } from "lucide-react";

import { toPng } from "html-to-image";

type DownloadQRButtonProps = {
  elementId: string;
  fileName: string;
};

export default function DownloadQRButton({
  elementId,
  fileName,
}: DownloadQRButtonProps) {
  const download = async () => {
    const element = document.getElementById(elementId);

    if (!element) {
      alert("QR Code not found.");
      return;
    }

    const dataUrl = await toPng(element, { pixelRatio: 4, backgroundColor: "#ffffff" });

    const link = document.createElement("a");
    link.download = `${fileName}.png`;
    link.href = dataUrl;
    link.click();
  };

  return (
    <button
      onClick={download}
      className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-2 focus-visible:outline-blue-600"
    >
      <Download size={16} className="text-white" aria-hidden="true" />
      Download QR
    </button>
  );
}