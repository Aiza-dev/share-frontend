import React from 'react';

export default function Footer() {
  return (
    <footer className="relative w-full mt-10 overflow-hidden border-t border-white/10 bg-[#111C2B]">

      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -top-24 left-1/4 w-64 h-64 bg-[#00F0FF]/5 rounded-full blur-[100px]" />
        <div className="absolute -bottom-24 right-1/4 w-64 h-64 bg-[#78244C]/10 rounded-full blur-[100px]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">

        {/* Main Footer */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-7">

          {/* Brand */}
          <div className="text-center md:text-left">
            <h3 className="text-xl font-bold text-white">
              
              <span className="text-[#00F0FF]">Vibe</span>
              <span className="text-[#E88AB0]">Share</span>
            </h3>

            <p className="mt-2 text-sm text-gray-500 max-w-xs">
              Fast, private and simple local sharing.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">

            {/* Facebook */}
            <a
              href="#"
              aria-label="Facebook"
              className="group w-10 h-10 rounded-xl flex items-center justify-center bg-[#17283A]/80 border border-white/10 text-gray-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] hover:-translate-y-1 transition-all duration-300 font-bold text-sm"
            >
              <span className="group-hover:scale-110 transition-transform">
                f
              </span>
            </a>

            {/* Instagram */}
            <a
              href="#"
              aria-label="Instagram"
              className="group w-10 h-10 rounded-xl flex items-center justify-center bg-[#17283A]/80 border border-white/10 text-gray-400 hover:text-[#E88AB0] hover:border-[#E88AB0]/40 hover:bg-[#78244C]/20 hover:shadow-[0_0_20px_rgba(232,138,176,0.15)] hover:-translate-y-1 transition-all duration-300 font-bold text-sm"
            >
              <span className="group-hover:scale-110 transition-transform">
                ◎
              </span>
            </a>

            {/* YouTube */}
            <a
              href="#"
              aria-label="YouTube"
              className="group w-10 h-10 rounded-xl flex items-center justify-center bg-[#17283A]/80 border border-white/10 text-gray-400 hover:text-[#E88AB0] hover:border-[#E88AB0]/40 hover:bg-[#78244C]/20 hover:shadow-[0_0_20px_rgba(232,138,176,0.15)] hover:-translate-y-1 transition-all duration-300 font-bold text-xs"
            >
              <span className="group-hover:scale-110 transition-transform">
                ▶
              </span>
            </a>

            {/* LinkedIn */}
            <a
              href="#"
              aria-label="LinkedIn"
              className="group w-10 h-10 rounded-xl flex items-center justify-center bg-[#17283A]/80 border border-white/10 text-gray-400 hover:text-[#00F0FF] hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.15)] hover:-translate-y-1 transition-all duration-300 font-bold text-xs"
            >
              <span className="group-hover:scale-110 transition-transform">
                in
              </span>
            </a>

          </div>
        </div>

        {/* Divider */}
        <div className="my-7 h-px bg-gradient-to-r from-transparent via-white/10 to-transparent" />

        {/* Bottom */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-2 text-xs text-gray-500">

          <p>
            © {new Date().getFullYear()} VibeShare.
          </p>

          <span className="hidden sm:block text-gray-700">
            •
          </span>

          <p className="text-center">
            Fast, Private local sharing.
          </p>

        </div>

      </div>
    </footer>
  );
}