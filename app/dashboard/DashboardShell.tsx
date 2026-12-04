"use client";

import { ReactNode, useState } from "react";
import { Menu, X } from "lucide-react";
import Sidebar from "../components/Sidebar";

interface DashboardShellProps {
  children: ReactNode;
  nfcLocked: boolean;
}

export default function DashboardShell({
  children,
  nfcLocked,
}: DashboardShellProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">

      {/* Mobile Header */}
      <header className="lg:hidden h-16 sticky top-0 z-30 border-b border-slate-200 bg-white flex items-center justify-between px-4">

        <button
          onClick={() => setSidebarOpen(true)}
          className="text-slate-700"
        >
          <Menu size={28} />
        </button>

        <div className="flex items-center gap-2">
  <img
    src="/iLinq-Logo.png"
    alt="iLinq.Team"
    className="w-8 h-8"
  />
  <span className="text-slate-900 font-bold text-lg">
    iLinq.Team
  </span>
</div>

        <div className="w-9 h-9 rounded-full overflow-hidden border border-blue-100 bg-blue-50 flex items-center justify-center">
  <span className="text-blue-600 text-sm font-semibold">
    U
  </span>
</div>

      </header>

      <div className="flex">

        {/* Desktop Sidebar */}
        <div className="hidden lg:block sticky top-0 h-screen shrink-0">
          <Sidebar nfcLocked={nfcLocked} />
        </div>

        {/* Main Content */}
        <div className="flex-1 min-w-0">
          {children}
        </div>

      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-black/60 z-40 lg:hidden"
        />
      )}

      {/* Mobile Drawer */}
      <div
        className={`fixed top-0 left-0 h-full z-50 transform transition-transform duration-300 ease-in-out w-80 lg:hidden ${
          sidebarOpen
            ? "translate-x-0"
            : "-translate-x-full"
        }`}
      >

        <div className="relative">

          <button
            onClick={() => setSidebarOpen(false)}
            className="absolute right-4 top-4 z-10 text-slate-600"
          >
            <X size={24} />
          </button>

          <Sidebar nfcLocked={nfcLocked} onNavigate={() => setSidebarOpen(false)} />

        </div>

      </div>

    </div>
  );
}