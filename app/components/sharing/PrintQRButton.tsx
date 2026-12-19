"use client";

import { Printer } from "lucide-react";

type PrintQRButtonProps = {
  elementId: string;
};

export default function PrintQRButton({
  elementId,
}: PrintQRButtonProps) {
  const handlePrint = () => {
    const element = document.getElementById(elementId);

    if (!element) {
      alert("QR Code not found.");
      return;
    }

    const printWindow = window.open("", "_blank");

    if (!printWindow) {
      alert("Unable to open print window.");
      return;
    }

    printWindow.document.write(`
      <html>
        <head>
          <title>Print QR Code</title>
          <style>
            body{
              display:flex;
              justify-content:center;
              align-items:center;
              height:100vh;
              margin:0;
              background:white;
            }
          </style>
        </head>
        <body>
          ${element.outerHTML}
        </body>
      </html>
    `);

    printWindow.document.close();
    printWindow.focus();
    printWindow.print();
    printWindow.close();
  };

  return (
    <button
      onClick={handlePrint}
      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-blue-600"
    >
      <Printer size={16} className="text-blue-600" aria-hidden="true" />
      Print QR
    </button>
  );
}