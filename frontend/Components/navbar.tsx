
"use client";

import { useState } from "react";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="relative z-50 w-full border-b border-white/10 bg-[#080D1A]">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">

        <a href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-cyan-400 text-lg font-bold text-[#080D1A]">
            C
          </div>
          <span className="text-xl font-bold text-white">
            CyberSentry<span className="text-cyan-400">AI</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          <a href="/" className="text-sm text-cyan-400">Home</a>
          <a href="/dashboard" className="text-sm text-gray-300 hover:text-white">Dashboard</a>
          <a href="/about" className="text-sm text-gray-300 hover:text-white">About</a>
          <a href="/login" className="text-sm text-gray-300 hover:text-white">Login</a>
        </div>

        <a
          href="/dashboard"
          className="hidden rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-[#080D1A] hover:bg-cyan-300 md:block"
        >
          Get Started →
        </a>

        <button
          type="button"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          className="rounded-lg border border-white/20 px-3 py-2 text-white md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </div>

      {menuOpen && (
        <div className="flex flex-col gap-5 border-t border-white/10 bg-[#080D1A] px-6 py-6 md:hidden">
          <a href="/" className="text-cyan-400">Home</a>
          <a href="/dashboard" className="text-gray-300">Dashboard</a>
          <a href="/about" className="text-gray-300">About</a>
          <a href="/login" className="text-gray-300">Login</a>
          <a href="/dashboard" className="font-semibold text-cyan-400">
            Get Started →
          </a>
        </div>
      )}
    </nav>
  );
}
