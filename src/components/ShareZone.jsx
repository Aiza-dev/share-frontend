import React, { useState, useEffect } from 'react';
import axios from 'axios';
import toast from 'react-hot-toast';
import {
  FileText,
  Upload,
  Copy,
  Trash2,
  Clock,
  ShieldCheck,
  ExternalLink,
  Wifi,
  LockKeyhole,
  Zap,
} from 'lucide-react';

const API_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';

export default function ShareZone() {
  const [activeTab, setActiveTab] = useState('text');
  const [textInput, setTextInput] = useState('');
  const [fileInput, setFileInput] = useState(null);
  const [shares, setShares] = useState([]);
  const [networkIp, setNetworkIp] = useState('');
  const [loading, setLoading] = useState(false);

  const fetchShares = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/api/share/network`
      );

      if (res.data.success) {
        setShares(res.data.data);
        setNetworkIp(res.data.networkIp);
      }
    } catch (error) {
      console.error('FETCH SHARES ERROR:', error);
      toast.error('Failed to load active network shares');
    }
  };

  useEffect(() => {
    fetchShares();

    const interval = setInterval(fetchShares, 10000);
    return () => clearInterval(interval);
  }, []);

  const handleTextSubmit = async (e) => {
    e.preventDefault();

    if (!textInput.trim()) {
      toast.error('Please enter some text!');
      return;
    }

    setLoading(true);

    try {
      const res = await axios.post(
        `${API_URL}/api/share/text`,
        {
          text: textInput,
        }
      );

      if (res.data.success) {
        toast.success('Text shared successfully!');
        setTextInput('');
        fetchShares();
      }
    } catch (err) {
      console.error('TEXT SHARE ERROR:', err);
      toast.error(
        err.response?.data?.message || 'Failed to share text'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleFileSubmit = async (e) => {
    e.preventDefault();

    if (!fileInput) {
      toast.error('Please select a file!');
      return;
    }

    const formData = new FormData();
    formData.append('file', fileInput);

    setLoading(true);

    try {
      const res = await axios.post(
        `${API_URL}/api/share/file`,
        formData,
        {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        }
      );

      if (res.data.success) {
        toast.success('File uploaded and shared!');
        setFileInput(null);
        e.target.reset();
        fetchShares();
      }
    } catch (err) {
      console.error('FILE UPLOAD ERROR:', err);
      toast.error(
        err.response?.data?.message || 'Failed to upload file'
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    try {
      const res = await axios.delete(
        `${API_URL}/api/share/${id}`
      );

      if (res.data.success) {
        toast.success('Deleted item');
        fetchShares();
      }
    } catch (err) {
      console.error('DELETE ERROR:', err);
      toast.error(
        err.response?.data?.message || 'Failed to delete item'
      );
    }
  };

  const copyToClipboard = async (content) => {
    try {
      await navigator.clipboard.writeText(content);
      toast.success('Copied to clipboard!');
    } catch (error) {
      console.error('COPY ERROR:', error);
      toast.error('Failed to copy text');
    }
  };

  // Cloudinary target URL ko direct new tab me open karega
  const handleOpenFile = (item) => {
    const url = typeof item === 'string' ? item : item.content;
    if (!url) return;

    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-[#111C2B] text-white">

      {/* =========================================
          BACKGROUND GLOW
      ========================================= */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-0 left-1/4 h-72 w-72 rounded-full bg-[#00F0FF]/10 blur-[120px]" />

        <div className="absolute top-72 right-0 h-80 w-80 rounded-full bg-[#78244C]/20 blur-[130px]" />

        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-[#A6426E]/10 blur-[120px]" />
      </div>

      {/* =========================================
          HERO / HEADER
      ========================================= */}
      <header className="relative px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-8">
        <div className="max-w-5xl mx-auto text-center">

          {/* Small Tag */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#00F0FF]/5 border border-[#00F0FF]/20 shadow-[0_0_20px_rgba(0,240,255,0.08)] mb-5">

            <span className="relative flex h-2.5 w-2.5">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#00F0FF] opacity-60" />

              <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[#00F0FF]" />
            </span>

            <span className="text-[10px] sm:text-xs font-semibold tracking-[0.25em] text-[#8BEFFF]">
              PRIVATE SHARING
            </span>

          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight">
            Share.
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#8BEFFF] to-[#E88AB0] drop-shadow-[0_0_18px_rgba(0,240,255,0.2)]">
              {' '}Connect.
            </span>
          </h1>

          <p className="mt-4 max-w-2xl mx-auto text-sm sm:text-base lg:text-lg text-gray-400 leading-relaxed">
            Share files and text instantly with devices connected
            to your network. Simple, private and fast.
          </p>

          {/* Tags */}
          <div className="mt-7 flex flex-wrap justify-center gap-2 sm:gap-3">

            {/* Private Sharing */}
            <div className="group flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#78244C]/20 border border-[#E88AB0]/15 text-[#FFD5E5] hover:border-[#E88AB0]/40 hover:bg-[#78244C]/30 hover:shadow-[0_0_20px_rgba(232,138,176,0.12)] transition-all duration-300">

              <LockKeyhole className="w-3.5 h-3.5 text-[#E88AB0] group-hover:scale-110 transition-transform" />

              <span className="text-[11px] sm:text-xs font-semibold tracking-wide">
               INSTANT SHARE
              </span>

            </div>

            {/* Same WiFi */}
            <div className="group flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#00F0FF]/5 border border-[#00F0FF]/15 text-[#B9F8FF] hover:border-[#00F0FF]/40 hover:bg-[#00F0FF]/10 hover:shadow-[0_0_20px_rgba(0,240,255,0.12)] transition-all duration-300">

              <Wifi className="w-3.5 h-3.5 text-[#00F0FF] group-hover:scale-110 transition-transform" />

              <span className="text-[11px] sm:text-xs font-semibold tracking-wide">
                SAME WIFI
              </span>

            </div>

            {/* Fast & Secure */}
            <div className="group flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#78244C]/20 border border-[#E88AB0]/15 text-[#FFD5E5] hover:border-[#E88AB0]/40 hover:bg-[#78244C]/30 hover:shadow-[0_0_20px_rgba(232,138,176,0.12)] transition-all duration-300">

              <Zap className="w-3.5 h-3.5 text-[#00F0FF] group-hover:scale-110 transition-transform" />

              <span className="text-[11px] sm:text-xs font-semibold tracking-wide">
                FAST & SECURE
              </span>

            </div>

          </div>
        </div>
      </header>

      {/* =========================================
          SHARE CONTENT
      ========================================= */}
      <section
        id="share"
        className="relative w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pb-12"
      >

        {/* =========================================
            NETWORK INFO
        ========================================= */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#263B53] via-[#2D4159] to-[#3A2940] p-4 sm:p-5 rounded-2xl border border-[#00F0FF]/20 shadow-[0_0_30px_rgba(0,240,255,0.08)] mb-8">

          <div className="absolute -top-16 -right-16 w-32 h-32 bg-[#00F0FF]/10 blur-3xl rounded-full" />

          <div className="relative flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">

            <div className="flex items-center gap-3">

              <div className="w-11 h-11 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center shadow-[0_0_18px_rgba(0,240,255,0.12)]">
                <ShieldCheck className="w-6 h-6 text-[#00F0FF]" />
              </div>

              <div>
                <p className="text-[11px] sm:text-xs uppercase tracking-widest text-gray-400">
                  Your Local Network Room IP
                </p>

                <p className="text-base sm:text-lg font-bold text-white tracking-wide mt-0.5">
                  {networkIp || 'Detecting...'}
                </p>
              </div>

            </div>

            <span className="self-start sm:self-auto text-xs bg-[#78244C]/70 text-[#FFD8E8] px-3 py-2 rounded-full border border-[#E88AB0]/20 shadow-[0_0_15px_rgba(120,36,76,0.25)]">
              ⏱ Auto-Deletes in 30 Mins
            </span>

          </div>
        </div>

        {/* =========================================
            MAIN SHARE BOX
        ========================================= */}
        <div className="relative overflow-hidden bg-gradient-to-br from-[#25394F]/95 via-[#2D4159]/95 to-[#39283A]/95 backdrop-blur-xl p-4 sm:p-6 lg:p-8 rounded-3xl shadow-[0_20px_60px_rgba(0,0,0,0.3)] border border-white/10">

          {/* Decorative Glow */}
          <div className="absolute -top-20 -left-20 w-48 h-48 bg-[#78244C]/20 blur-3xl rounded-full pointer-events-none" />

          <div className="absolute -bottom-20 -right-20 w-48 h-48 bg-[#00F0FF]/10 blur-3xl rounded-full pointer-events-none" />

          {/* Tabs */}
          <div className="relative flex flex-col sm:flex-row gap-2 sm:gap-3 border-b border-white/10 pb-4 mb-6">

            {/* Text Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('text')}
              className={`group flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 cursor-pointer ${
                activeTab === 'text'
                  ? 'bg-gradient-to-r from-[#78244C] to-[#91345F] text-white shadow-[0_0_22px_rgba(120,36,76,0.4)] border border-[#E88AB0]/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)]'
              }`}
            >
              <FileText className="w-4 h-4 group-hover:scale-110 transition-transform" />

              Text Snippet
            </button>

            {/* File Tab */}
            <button
              type="button"
              onClick={() => setActiveTab('file')}
              className={`group flex items-center justify-center sm:justify-start gap-2 px-4 py-3 rounded-xl font-medium transition-all duration-300 cursor-pointer ${
                activeTab === 'file'
                  ? 'bg-gradient-to-r from-[#78244C] to-[#91345F] text-white shadow-[0_0_22px_rgba(120,36,76,0.4)] border border-[#E88AB0]/20'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 hover:shadow-[0_0_15px_rgba(0,240,255,0.08)]'
              }`}
            >
              <Upload className="w-4 h-4 group-hover:scale-110 transition-transform" />

              Upload File
            </button>

          </div>

          {/* =========================================
              TEXT FORM
          ========================================= */}
          {activeTab === 'text' ? (

            <form onSubmit={handleTextSubmit}>

              <textarea
                rows="5"
                value={textInput}
                onChange={(e) => setTextInput(e.target.value)}
                placeholder="Paste notes, links, or text snippets here..."
                className="w-full p-4 sm:p-5 rounded-2xl bg-[#17283A]/70 border border-white/10 text-white placeholder-gray-500 focus:outline-none focus:border-[#00F0FF]/50 focus:ring-2 focus:ring-[#00F0FF]/10 focus:shadow-[0_0_25px_rgba(0,240,255,0.08)] transition-all duration-300 resize-none"
              />

              <button
                type="submit"
                disabled={loading}
                className="group mt-4 w-full bg-gradient-to-r from-[#78244C] to-[#91345F] hover:from-[#91345F] hover:to-[#A6426E] text-white font-semibold py-3.5 rounded-xl transition-all duration-300 cursor-pointer shadow-[0_8px_25px_rgba(120,36,76,0.25)] hover:shadow-[0_0_30px_rgba(232,138,176,0.25)] hover:-translate-y-0.5 disabled:opacity-50 disabled:hover:translate-y-0"
              >
                {loading ? 'Sharing...' : 'Share Text Now'}
              </button>

            </form>

          ) : (

            /* =========================================
                FILE FORM
            ========================================= */
            <form onSubmit={handleFileSubmit}>

              <div className="relative group">

                <input
                  type="file"
                  onChange={(e) => {
                    const selectedFile = e.target.files?.[0] || null;
                    setFileInput(selectedFile);
                  }}
                  className="w-full p-4 rounded-2xl bg-[#17283A]/70 border border-white/10 text-gray-300 file:mr-3 file:py-2.5 file:px-4 file:rounded-xl file:border-0 file:bg-[#78244C] file:text-white file:font-medium hover:file:bg-[#91345F] file:transition cursor-pointer hover:border-[#00F0FF]/30 transition-all duration-300 "
                />

              </div>

              {fileInput && (

                <div className="mt-4 flex items-center gap-3 bg-[#17283A]/70 border border-[#00F0FF]/10 rounded-xl px-4 py-3 shadow-[0_0_20px_rgba(0,240,255,0.04)] ">

                  <div className="w-10 h-10 rounded-lg bg-[#00F0FF]/10 flex items-center justify-center">
                    <FileText className="w-5 h-5 text-[#00F0FF] " />
                  </div>

                  <div className="overflow-hidden">
                    <p className="text-xs text-gray-500 ">
                      Selected file
                    </p>

                    <p className="text-sm text-white truncate ">
                      {fileInput.name}
                    </p>
                  </div>

                </div>

              )}

              <button
                type="submit"
                disabled={loading || !fileInput}
                className="group mt-4 w-full bg-gradient-to-r from-[#78244C] to-[#91345F] hover:from-[#91345F] hover:to-[#A6426E] text-white font-semibold py-3.5 rounded-xl transition-all duration-300 cursor-pointer shadow-[0_8px_25px_rgba(120,36,76,0.25)] hover:shadow-[0_0_30px_rgba(232,138,176,0.25)] hover:-translate-y-0.5 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:translate-y-0"
              >
                {loading ? 'Uploading...' : 'Upload & Share File'}
              </button>

            </form>
          )}

        </div>

        {/* =========================================
            ACTIVE SHARED ITEMS
        ========================================= */}
        <div className="relative mt-10 sm:mt-12">

          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-5">

            {/* Heading */}
            <h3 className="text-xl sm:text-2xl font-bold text-white flex items-center gap-3">

              {/* Clock Icon */}
              <span className="w-9 h-9 rounded-xl bg-[#00F0FF]/10 border border-[#00F0FF]/20 flex items-center justify-center shadow-[0_0_15px_rgba(0,240,255,0.08)]">
                <Clock className="w-5 h-5 text-[#00F0FF]" />
              </span>

              {/* Gradient Heading */}
              <span>
                Active
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#00F0FF] via-[#8BEFFF] to-[#E88AB0]">
                  {' '}Shared Items
                </span>
              </span>

            </h3>

            {/* Auto Update Status */}
            <span className="flex items-center gap-2 text-xs text-gray-500 ml-12 sm:ml-0">

              <span className="relative flex h-2 w-2">

                <span className="absolute inline-flex h-full w-full rounded-full bg-[#00F0FF] opacity-60 animate-ping" />

                <span className="relative inline-flex h-2 w-2 rounded-full bg-[#00F0FF]" />

              </span>

              Updates automatically

            </span>

          </div>

          {/* No Shares */}
          {shares.length === 0 ? (

            <div className="text-gray-500 text-center py-12 bg-[#2D4159]/40 rounded-2xl border border-white/5">

              <FileText className="w-10 h-10 mx-auto mb-3 text-gray-600" />

              <p>
                No active shares found on this network.
              </p>

            </div>

          ) : (

            /* Shares List */
            <div className="grid gap-3 sm:gap-4">

              {shares.map((item) => (

                <div
                  key={item._id}
                  className="group bg-gradient-to-r from-[#2D4159] to-[#302B42] p-4 sm:p-5 rounded-2xl flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 border border-white/5 shadow-lg hover:border-[#00F0FF]/20 hover:shadow-[0_0_25px_rgba(0,240,255,0.07)] transition-all duration-300"
                >

                  {/* Content */}
                  <div className="overflow-hidden pr-0 sm:pr-4 min-w-0">

                    {item.type === 'text' ? (

                      <p className="text-white font-mono text-sm break-all leading-relaxed">
                        {item.content}
                      </p>

                    ) : (

                      <div className="flex items-center gap-3 min-w-0">

                        <div className="shrink-0 w-10 h-10 rounded-xl bg-[#78244C]/30 border border-[#E88AB0]/10 flex items-center justify-center">

                          <FileText className="w-5 h-5 text-[#00F0FF]" />

                        </div>

                        <span className="text-white font-medium truncate">
                          {item.fileName}
                        </span>

                      </div>

                    )}

                    <span className="text-xs text-gray-500 mt-2 block">
                      Created:{' '}
                      {new Date(item.createdAt).toLocaleTimeString()}
                    </span>

                  </div>

                  {/* Actions */}
                  <div className="flex items-center gap-2 shrink-0">

                    {/* Copy / Open */}
                    {item.type === 'text' ? (

                      <button
                        type="button"
                        onClick={() => copyToClipboard(item.content)}
                        className="group/btn p-2.5 bg-[#17283A]/80 hover:bg-[#78244C] text-gray-300 hover:text-white rounded-xl transition-all duration-300 cursor-pointer hover:shadow-[0_0_18px_rgba(120,36,76,0.4)] hover:-translate-y-0.5"
                        title="Copy Text"
                      >
                        <Copy className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                      </button>

                    ) : (

                      <button
                        type="button"
                        onClick={() => handleOpenFile(item)}
                        className="group/btn p-2.5 bg-[#17283A]/80 hover:bg-[#78244C] text-gray-300 hover:text-white rounded-xl transition-all duration-300 cursor-pointer hover:shadow-[0_0_18px_rgba(0,240,255,0.18)] hover:-translate-y-0.5"
                        title="Open File"
                      >
                        <ExternalLink className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                      </button>

                    )}

                    {/* Delete */}
                    <button
                      type="button"
                      onClick={() => handleDelete(item._id)}
                      className="group/btn p-2.5 bg-red-950/40 hover:bg-red-700 text-gray-300 hover:text-white rounded-xl transition-all duration-300 cursor-pointer hover:shadow-[0_0_18px_rgba(239,68,68,0.25)] hover:-translate-y-0.5"
                      title="Delete Now"
                    >
                      <Trash2 className="w-4 h-4 group-hover/btn:scale-110 transition-transform" />
                    </button>

                  </div>

                </div>

              ))}

            </div>

          )}

        </div>

      </section>
    </main>
  );
}