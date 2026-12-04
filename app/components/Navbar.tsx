"use client";

import { useState } from "react";
import Link from "next/link";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    { label: "Home", href: "/" },
    { label: "Features", href: "/#features" },
    { label: "Pricing", href: "/pricing" },
    { label: "About Us", href: "/about" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full bg-white text-slate-900 border-b border-slate-200 shadow-sm">

      <div className="max-w-7xl mx-auto px-6 lg:px-10 h-20 flex items-center justify-between">

        <Link
          href="/"
          className="text-3xl font-extrabold tracking-tight"
        >
          iLinq<span className="text-blue-600">.Team</span>
        </Link>

        <div className="hidden md:flex items-center gap-8 ml-auto mr-8">

          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="text-sm font-medium text-slate-600 hover:text-blue-600 transition"
            >
              {link.label}
            </Link>
          ))}

        </div>

        <div className="hidden md:flex items-center gap-5">

          <Link
            href="/login"
            className="text-sm font-semibold text-slate-700 hover:text-blue-600"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            className="rounded-full bg-blue-600 px-6 py-3 text-sm font-semibold text-white hover:bg-blue-700 transition"
          >
            Get Started
          </Link>

        </div>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          className="md:hidden text-3xl text-slate-900"
        >
          {menuOpen ? "×" : "☰"}
        </button>

      </div>

      {menuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-6 flex flex-col gap-5">

          {links.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              className="font-medium text-slate-700"
            >
              {link.label}
            </Link>
          ))}

          <Link
            href="/login"
            onClick={() => setMenuOpen(false)}
            className="font-medium text-slate-700"
          >
            Log in
          </Link>

          <Link
            href="/signup"
            onClick={() => setMenuOpen(false)}
            className="rounded-full bg-blue-600 px-6 py-3 text-center font-semibold text-white"
          >
            Get Started
          </Link>

        </div>
      )}

    </nav>
  );
}
