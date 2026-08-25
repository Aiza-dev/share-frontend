import React from 'react';
import { Wifi, Lock, Zap, Sparkles, ArrowRight } from 'lucide-react';

export default function About() {
  return (
    <section
      id="how-it-works"
      className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-0 w-64 h-64 bg-[#00F0FF]/10 rounded-full blur-[110px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#78244C]/20 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <div className="relative text-center mb-10 sm:mb-14">

        {/* Small Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00F0FF]/5 border border-[#00F0FF]/20 shadow-[0_0_20px_rgba(0,240,255,0.08)] mb-5">
          <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />

          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-[#8BEFFF]">
            SIMPLE • PRIVATE • FAST
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          How It
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#8BEFFF] to-[#E88AB0]">
            {' '}Works
          </span>
        </h2>

        <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base text-gray-400 leading-relaxed">
          Share anything with devices around you in just a few
          simple steps — no complicated setup required.
        </p>
      </div>

      {/* Steps */}
      <div className="relative grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">

        {/* Step 1 */}
        <div className="group relative overflow-hidden bg-gradient-to-br from-[#25394F]/95 via-[#2D4159]/95 to-[#39283A]/95 backdrop-blur-xl p-6 sm:p-7 rounded-3xl border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.2)] hover:border-[#00F0FF]/25 hover:shadow-[0_0_35px_rgba(0,240,255,0.08)] hover:-translate-y-1 transition-all duration-300">

          {/* Glow */}
          <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#00F0FF]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Number */}
          <div className="absolute top-5 right-5 text-5xl font-black text-white/[0.03] group-hover:text-[#00F0FF]/10 transition-colors">
            01
          </div>

          {/* Icon */}
          <div className="relative w-14 h-14 rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center mb-5 shadow-[0_0_20px_rgba(0,240,255,0.08)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.18)] transition-all duration-300">
            <Wifi className="w-7 h-7 text-[#00F0FF] group-hover:scale-110 transition-transform duration-300" />
          </div>

          <span className="text-[10px] font-bold tracking-[0.2em] text-[#00F0FF]">
            STEP 01
          </span>

          <h3 className="text-xl font-bold text-white mt-2 mb-3">
            Connect Wi-Fi
          </h3>

          <p className="text-gray-400 text-sm leading-6">
            Devices on the same local network or Wi-Fi share
            an automatic network room without any setup.
          </p>

          <div className="mt-5 flex items-center gap-2 text-xs text-gray-500 group-hover:text-[#8BEFFF] transition-colors">
            <span>Same network</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Step 2 */}
        <div className="group relative overflow-hidden bg-gradient-to-br from-[#25394F]/95 via-[#2D4159]/95 to-[#39283A]/95 backdrop-blur-xl p-6 sm:p-7 rounded-3xl border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.2)] hover:border-[#E88AB0]/25 hover:shadow-[0_0_35px_rgba(232,138,176,0.08)] hover:-translate-y-1 transition-all duration-300">

          {/* Glow */}
          <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#78244C]/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Number */}
          <div className="absolute top-5 right-5 text-5xl font-black text-white/[0.03] group-hover:text-[#E88AB0]/10 transition-colors">
            02
          </div>

          {/* Icon */}
          <div className="relative w-14 h-14 rounded-2xl bg-[#78244C]/20 border border-[#E88AB0]/15 flex items-center justify-center mb-5 shadow-[0_0_20px_rgba(120,36,76,0.12)] group-hover:shadow-[0_0_25px_rgba(232,138,176,0.18)] transition-all duration-300">
            <Zap className="w-7 h-7 text-[#E88AB0] group-hover:scale-110 transition-transform duration-300" />
          </div>

          <span className="text-[10px] font-bold tracking-[0.2em] text-[#E88AB0]">
            STEP 02
          </span>

          <h3 className="text-xl font-bold text-white mt-2 mb-3">
            Paste & Share
          </h3>

          <p className="text-gray-400 text-sm leading-6">
            Drop text snippets or files directly. Cloudinary
            securely stores images and media assets instantly.
          </p>

          <div className="mt-5 flex items-center gap-2 text-xs text-gray-500 group-hover:text-[#FFD5E5] transition-colors">
            <span>Instant sharing</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

        {/* Step 3 */}
        <div className="group relative overflow-hidden bg-gradient-to-br from-[#25394F]/95 via-[#2D4159]/95 to-[#39283A]/95 backdrop-blur-xl p-6 sm:p-7 rounded-3xl border border-white/10 shadow-[0_15px_40px_rgba(0,0,0,0.2)] hover:border-[#00F0FF]/25 hover:shadow-[0_0_35px_rgba(0,240,255,0.08)] hover:-translate-y-1 transition-all duration-300">

          {/* Glow */}
          <div className="absolute -top-16 -right-16 w-36 h-36 bg-[#00F0FF]/10 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Number */}
          <div className="absolute top-5 right-5 text-5xl font-black text-white/[0.03] group-hover:text-[#00F0FF]/10 transition-colors">
            03
          </div>

          {/* Icon */}
          <div className="relative w-14 h-14 rounded-2xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center mb-5 shadow-[0_0_20px_rgba(0,240,255,0.08)] group-hover:shadow-[0_0_25px_rgba(0,240,255,0.18)] transition-all duration-300">
            <Lock className="w-7 h-7 text-[#00F0FF] group-hover:scale-110 transition-transform duration-300" />
          </div>

          <span className="text-[10px] font-bold tracking-[0.2em] text-[#00F0FF]">
            STEP 03
          </span>

          <h3 className="text-xl font-bold text-white mt-2 mb-3">
            Auto Expiry
          </h3>

          <p className="text-gray-400 text-sm leading-6">
            No login required. Shares auto-destroy after 30
            minutes via MongoDB TTL indexing for privacy.
          </p>

          <div className="mt-5 flex items-center gap-2 text-xs text-gray-500 group-hover:text-[#8BEFFF] transition-colors">
            <span>Privacy protected</span>
            <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
          </div>
        </div>

      </div>
    </section>
  );
}