import React from 'react';
import { Share2, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme();

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-white/10 bg-[#111C2B]/90 backdrop-blur-xl shadow-[0_5px_30px_rgba(0,0,0,0.25)]">

      {/* Top Glow Line */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#00F0FF]/60 to-transparent" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 py-3.5">

        <div className="flex items-center justify-between gap-4">

          {/* =========================
              LOGO / WEBSITE NAME
          ========================= */}
          <a
            href="#"
            className="group flex items-center gap-2.5 shrink-0"
          >

            {/* VibeShare Logo */}
            <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-[#00F0FF]/15 to-[#E88AB0]/15 border border-[#00F0FF]/20 flex items-center justify-center shadow-[0_0_18px_rgba(0,240,255,0.08)] group-hover:border-[#E88AB0]/50 group-hover:shadow-[0_0_28px_rgba(232,138,176,0.25)] transition-all duration-300">

              {/* Small Glow */}
              <div className="absolute inset-0 rounded-xl bg-gradient-to-br from-[#00F0FF]/10 to-[#E88AB0]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <Share2
                className="relative z-10 w-5 h-5 text-[#00F0FF] group-hover:text-[#E88AB0] group-hover:scale-110 group-hover:rotate-3 transition-all duration-300"
              />

            </div>

            {/* Website Name */}
            <div>

              <span className="block text-lg sm:text-xl font-bold tracking-wide whitespace-nowrap">

                <span className="text-[#00F0FF] group-hover:text-[#8BEFFF] transition-colors duration-300">
                  Vibe
                </span>

                <span className="text-[#E88AB0] group-hover:text-[#FFD5E5] transition-colors duration-300">
                  Share
                </span>

              </span>

              {/* Tagline */}
              <p className="hidden sm:block text-[9px] tracking-[0.2em] text-gray-500 uppercase">
                Private • Fast • Local
              </p>

            </div>

          </a>

          {/* =========================
              NAVIGATION
          ========================= */}
          <div className="flex items-center gap-1 sm:gap-2">

            {/* Share */}
            <a
              href="#share"
              className="group relative px-2.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-300 hover:text-white transition-all duration-300"
            >
              <span className="relative z-10">
                Share
              </span>

              <span className="absolute inset-0 rounded-lg bg-transparent group-hover:bg-[#00F0FF]/10 group-hover:shadow-[0_0_18px_rgba(0,240,255,0.08)] transition-all duration-300" />
            </a>

            {/* How It Works */}
            <a
              href="#how-it-works"
              className="group relative hidden sm:block px-3 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-300 hover:text-white transition-all duration-300"
            >
              <span className="relative z-10">
               Explore
              </span>

              <span className="absolute inset-0 rounded-lg bg-transparent group-hover:bg-[#00F0FF]/10 group-hover:shadow-[0_0_18px_rgba(0,240,255,0.08)] transition-all duration-300" />
            </a>

            {/* Contact */}
            <a
              href="#contact"
              className="group relative px-2.5 sm:px-4 py-2 rounded-lg text-xs sm:text-sm font-medium text-gray-300 hover:text-white transition-all duration-300"
            >
              <span className="relative z-10">
                Contact
              </span>

              <span className="absolute inset-0 rounded-lg bg-transparent group-hover:bg-[#00F0FF]/10 group-hover:shadow-[0_0_18px_rgba(0,240,255,0.08)] transition-all duration-300" />
            </a>

            {/* =========================
                THEME TOGGLE
            ========================= */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle theme"
              className="group relative ml-1 sm:ml-2 w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-br from-[#78244C] to-[#91345F] border border-[#E88AB0]/20 hover:border-[#E88AB0]/50 text-white flex items-center justify-center cursor-pointer shadow-[0_0_15px_rgba(120,36,76,0.2)] hover:shadow-[0_0_25px_rgba(232,138,176,0.25)] hover:-translate-y-0.5 transition-all duration-300"
            >
              <span className="group-hover:rotate-12 group-hover:scale-110 transition-all duration-300">

                {isDark ? (
                  <Sun className="w-4 h-4 sm:w-5 sm:h-5" />
                ) : (
                  <Moon className="w-4 h-4 sm:w-5 sm:h-5" />
                )}

              </span>
            </button>

          </div>
        </div>
      </div>
    </nav>
  );
}