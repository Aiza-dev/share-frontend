import React, { useState } from 'react';
import toast from 'react-hot-toast';
import {
  Mail,
  User,
  MessageSquare,
  Send,
  Sparkles,
} from 'lucide-react';

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    toast.success('Thank you for reaching out! We received your message.');
    setFormData({ name: '', email: '', message: '' });
  };

  return (
    <section
      id="contact"
      className="relative w-full max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 overflow-hidden"
    >
      {/* Background Glows */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-64 h-64 bg-[#00F0FF]/10 rounded-full blur-[110px]" />
        <div className="absolute bottom-0 right-0 w-72 h-72 bg-[#78244C]/20 rounded-full blur-[120px]" />
      </div>

      {/* Header */}
      <div className="relative text-center mb-8 sm:mb-10">

        {/* Small Tag */}
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00F0FF]/5 border border-[#00F0FF]/20 shadow-[0_0_20px_rgba(0,240,255,0.08)] mb-5">
          <Sparkles className="w-3.5 h-3.5 text-[#00F0FF]" />

          <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-[#8BEFFF]">
            LET'S CONNECT
          </span>
        </div>

        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight">
          Get in
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#8BEFFF] to-[#E88AB0]">
            {' '}Touch
          </span>
        </h2>

        <p className="mt-3 max-w-xl mx-auto text-sm sm:text-base text-gray-400 leading-relaxed">
          Have a question or feedback? We'd love to hear from you.
          Drop us a message and we'll get back to you.
        </p>
      </div>

      {/* Contact Card */}
      <form
        onSubmit={handleSubmit}
        className="relative max-w-2xl mx-auto overflow-hidden bg-gradient-to-br from-[#25394F]/95 via-[#2D4159]/95 to-[#39283A]/95 backdrop-blur-xl p-5 sm:p-7 lg:p-8 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10"
      >
        {/* Card Glows */}
        <div className="absolute -top-20 -left-20 w-48 h-48 bg-[#78244C]/20 rounded-full blur-3xl pointer-events-none" />

        <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-[#00F0FF]/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative space-y-5">

          {/* Name */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
              <User className="w-4 h-4 text-[#00F0FF]" />
              Your Name
            </label>

            <input
              type="text"
              required
              value={formData.name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  name: e.target.value,
                })
              }
              placeholder="Enter your name"
              className="w-full p-3.5 sm:p-4 rounded-xl bg-[#17283A]/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-2 focus:ring-[#00F0FF]/10 focus:shadow-[0_0_22px_rgba(0,240,255,0.08)] transition-all duration-300"
            />
          </div>

          {/* Email */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
              <Mail className="w-4 h-4 text-[#00F0FF]" />
              Email Address
            </label>

            <input
              type="email"
              required
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
              placeholder="you@example.com"
              className="w-full p-3.5 sm:p-4 rounded-xl bg-[#17283A]/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-2 focus:ring-[#00F0FF]/10 focus:shadow-[0_0_22px_rgba(0,240,255,0.08)] transition-all duration-300"
            />
          </div>

          {/* Message */}
          <div>
            <label className="flex items-center gap-2 text-sm font-medium text-gray-300 mb-2">
              <MessageSquare className="w-4 h-4 text-[#00F0FF]" />
              Message
            </label>

            <textarea
              rows="5"
              required
              value={formData.message}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  message: e.target.value,
                })
              }
              placeholder="Write your message here..."
              className="w-full p-3.5 sm:p-4 rounded-xl bg-[#17283A]/80 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-2 focus:ring-[#00F0FF]/10 focus:shadow-[0_0_22px_rgba(0,240,255,0.08)] transition-all duration-300 resize-none"
            />
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="group w-full flex items-center justify-center gap-2 bg-gradient-to-r from-[#78244C] to-[#91345F] hover:from-[#91345F] hover:to-[#A6426E] text-white font-semibold py-3.5 rounded-xl transition-all duration-300 cursor-pointer shadow-[0_8px_25px_rgba(120,36,76,0.25)] hover:shadow-[0_0_30px_rgba(232,138,176,0.25)] hover:-translate-y-0.5"
          >
            <Send className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-0.5 transition-transform duration-300" />
            Send Message
          </button>

        </div>
      </form>
    </section>
  );
}