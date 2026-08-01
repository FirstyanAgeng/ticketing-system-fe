'use client';

import { useEffect, useState } from 'react';
import { fetchEvents } from '@/lib/api';
import EventCard from '@/components/EventCard';
import { Ticket, Sparkles, ShieldCheck, Zap, Users, Search, RefreshCw, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  const loadEvents = async () => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetchEvents();
      setEvents(res.data || []);
    } catch (err) {
      setError('Gagal menghubungkan ke server API. Pastikan backend server Express telah berjalan.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const categories = ['All', ...new Set(events.map(e => e.category).filter(Boolean))];

  const filteredEvents = events.filter(e => {
    const matchesSearch = e.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          e.location.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || e.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl glass-card border border-indigo-500/20 p-8 sm:p-12">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl pointer-events-none animate-pulse-glow" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 bg-purple-600/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 text-indigo-300 text-xs font-semibold">
            <Sparkles className="w-4 h-4 text-indigo-400" />
            <span>Gratis 100% — Tanpa Biaya Pendaftaran</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Ikuti Event Spesial & <br className="hidden sm:inline" />
            <span className="bg-clip-text text-transparent bg-gradient-to-r from-indigo-400 via-purple-300 to-pink-400">
              Dapatkan E-Tiket Gratis Anda
            </span>
          </h1>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed max-w-2xl">
            Daftar dalam hitungan detik, dapatkan QR Code E-Tiket instan untuk akses masuk event eksklusif perusahaan kami, dan nikmati pengalaman acara terbaik.
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-4 border-t border-gray-800/80 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-indigo-400" />
              <span>Tiket Instan QR Code</span>
            </div>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Validasi Check-in Cepat</span>
            </div>
            <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
              <Users className="w-4 h-4 text-purple-400" />
              <span>Sertifikat & Jejaring</span>
            </div>
          </div>
        </div>
      </section>

      {/* Filter & Search Controls */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Ticket className="w-5 h-5 text-indigo-400" />
              Jadwal Event Mendatang
            </h2>
            <p className="text-xs text-gray-400 mt-0.5">
              Pilih event yang ingin Anda ikuti dan lengkapi formulir pendaftaran.
            </p>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Cari judul / lokasi event..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-gray-900/90 text-xs text-gray-200 pl-9 pr-4 py-2.5 rounded-xl border border-gray-800 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Category Pills */}
        {categories.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white shadow-md shadow-indigo-600/20'
                    : 'bg-gray-900 text-gray-400 hover:text-white border border-gray-800'
                }`}
              >
                {cat === 'All' ? 'Semua Kategori' : cat}
              </button>
            ))}
          </div>
        )}

        {/* Loading / Error States */}
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass-panel h-96 rounded-2xl animate-pulse bg-gray-900/50" />
            ))}
          </div>
        ) : error ? (
          <div className="glass-panel p-8 rounded-2xl border border-red-500/30 text-center space-y-4 max-w-lg mx-auto">
            <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
            <div>
              <p className="text-sm font-semibold text-white">{error}</p>
              <p className="text-xs text-gray-400 mt-1">
                Aplikasi Express API backend perlu berjalan di port 5000.
              </p>
            </div>
            <button
              onClick={loadEvents}
              className="inline-flex items-center gap-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-semibold"
            >
              <RefreshCw className="w-4 h-4" />
              Coba Lagi
            </button>
          </div>
        ) : filteredEvents.length === 0 ? (
          <div className="glass-panel p-12 rounded-2xl text-center space-y-3 border border-gray-800">
            <Ticket className="w-12 h-12 text-gray-600 mx-auto" />
            <h3 className="text-base font-bold text-white">Tidak Ada Event Ditemukan</h3>
            <p className="text-xs text-gray-400 max-w-sm mx-auto">
              {searchQuery ? `Tidak ada event sesuai kata kunci "${searchQuery}"` : 'Belum ada event publik yang dipublikasikan saat ini.'}
            </p>
          </div>
        ) : (
          /* Events Grid */
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredEvents.map((event) => (
              <EventCard key={event._id} event={event} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
