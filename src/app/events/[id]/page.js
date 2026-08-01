'use client';

import { useEffect, useState, use } from 'react';
import { fetchEventById, registerVisitorApi } from '@/lib/api';
import TicketCard from '@/components/TicketCard';
import confetti from 'canvas-confetti';
import { Calendar, Clock, MapPin, Users, Ticket, ArrowLeft, CheckCircle2, ShieldAlert, Sparkles, Building, User, Mail, Phone } from 'lucide-react';
import Link from 'next/link';

export default function EventDetailPage({ params }) {
  const resolvedParams = use(params);
  const eventId = resolvedParams.id;

  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Form State
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    whatsapp: '',
    institution: '',
    consentGiven: true
  });
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState('');
  
  // Registration Success State
  const [registeredTicket, setRegisteredTicket] = useState(null);
  const [emailResult, setEmailResult] = useState(null);

  useEffect(() => {
    const loadData = async () => {
      setLoading(true);
      try {
        const res = await fetchEventById(eventId);
        setEvent(res.data);
      } catch (err) {
        setError(err.message || 'Event tidak ditemukan');
      } finally {
        setLoading(false);
      }
    };
    if (eventId) loadData();
  }, [eventId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError('');

    if (!formData.fullName.trim()) {
      setFormError('Nama Lengkap wajib diisi.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setFormError('Email tidak valid.');
      return;
    }
    if (!formData.whatsapp.trim() || formData.whatsapp.length < 8) {
      setFormError('Nomor WhatsApp wajib diisi dengan benar.');
      return;
    }
    if (!formData.consentGiven) {
      setFormError('Anda wajib mencentang persetujuan data untuk mendaftar.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await registerVisitorApi({
        eventId,
        ...formData
      });

      setRegisteredTicket(res.data);
      setEmailResult(res.emailResult);

      // Trigger Confetti Celebration
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 }
      });

    } catch (err) {
      setFormError(err.message || 'Gagal mendaftar. Silakan coba lagi.');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="max-w-4xl mx-auto py-12 space-y-6 animate-pulse">
        <div className="h-8 bg-gray-800 w-1/3 rounded-lg" />
        <div className="h-64 bg-gray-900 rounded-2xl" />
        <div className="h-40 bg-gray-900 rounded-2xl" />
      </div>
    );
  }

  if (error || !event) {
    return (
      <div className="max-w-lg mx-auto py-16 text-center space-y-4">
        <div className="glass-panel p-8 rounded-2xl border border-red-500/30">
          <ShieldAlert className="w-12 h-12 text-red-400 mx-auto mb-3" />
          <h2 className="text-lg font-bold text-white">Event Tidak Ditemukan</h2>
          <p className="text-xs text-gray-400 mt-1">{error || 'Event yang Anda cari tidak tersedia.'}</p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-6 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-xs font-semibold rounded-xl border border-gray-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Katalog Event
          </Link>
        </div>
      </div>
    );
  }

  const isFull = event.registeredCount >= event.quota;
  const isInactive = event.status !== 'Active';

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Back Button */}
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Semua Event
        </Link>
      </div>

      {/* If Ticket is already generated successfully */}
      {registeredTicket ? (
        <div className="space-y-6">
          <div className="glass-panel p-6 rounded-2xl border border-emerald-500/40 text-center space-y-2 bg-emerald-950/20">
            <div className="w-12 h-12 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mx-auto mb-1">
              <CheckCircle2 className="w-7 h-7" />
            </div>
            <h2 className="text-2xl font-extrabold text-white">Pendaftaran Berhasil!</h2>
            <p className="text-xs text-emerald-300 max-w-md mx-auto">
              E-Tiket resmi Anda telah dibuat secara otomatis. Salinan tiket juga telah dikirimkan ke Email & WhatsApp Anda.
            </p>
          </div>

          <TicketCard ticket={registeredTicket} emailResult={emailResult} />

          <div className="text-center pt-4">
            <button
              onClick={() => {
                setRegisteredTicket(null);
                setFormData({ fullName: '', email: '', whatsapp: '', institution: '', consentGiven: true });
              }}
              className="text-xs text-indigo-400 hover:underline font-semibold"
            >
              + Daftar Pengunjung Lain untuk Event Ini
            </button>
          </div>
        </div>
      ) : (
        /* Event Details & Registration Split View */
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Event Details */}
          <div className="lg:col-span-7 space-y-6">
            <div className="glass-panel rounded-2xl overflow-hidden border border-gray-800">
              <div className="relative h-64 sm:h-80 w-full">
                <img
                  src={event.poster || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&auto=format&fit=crop&q=80"}
                  alt={event.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-black/60 backdrop-blur-md text-indigo-300 border border-indigo-500/30">
                    {event.category || 'Event'}
                  </span>
                </div>
              </div>

              <div className="p-6 space-y-6">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-white leading-tight">
                    {event.title}
                  </h1>
                </div>

                {/* Info Pills */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 bg-gray-900/80 rounded-xl border border-gray-800 text-xs text-gray-200">
                  <div className="flex items-center gap-2.5">
                    <Calendar className="w-4 h-4 text-indigo-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-mono">Tanggal</span>
                      <span className="font-semibold">{event.date}</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-mono">Waktu</span>
                      <span className="font-semibold">{event.time}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-2.5 sm:col-span-2 pt-2 border-t border-gray-800">
                    <MapPin className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[10px] text-gray-500 block uppercase font-mono">Lokasi Venue</span>
                      <span className="font-semibold">{event.location}</span>
                    </div>
                  </div>
                </div>

                {/* Event Description */}
                <div>
                  <h3 className="text-sm font-bold text-white mb-2">Deskripsi Event</h3>
                  <p className="text-xs text-gray-300 leading-relaxed whitespace-pre-line">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Lead Registration Form */}
          <div className="lg:col-span-5 sticky top-24">
            <div className="glass-card rounded-2xl p-6 border border-indigo-500/30 shadow-2xl space-y-6">
              <div>
                <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-indigo-500/20 text-indigo-300 text-[11px] font-bold mb-2">
                  <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                  Pendaftaran Gratis
                </div>
                <h2 className="text-xl font-extrabold text-white">Formulir Pendaftaran</h2>
                <p className="text-xs text-gray-400 mt-1">
                  Isi data diri Anda di bawah ini untuk mengklaim E-Tiket QR Code gratis.
                </p>
              </div>

              {/* Quota Banner */}
              <div className="p-3 bg-gray-900/90 rounded-xl border border-gray-800 flex items-center justify-between text-xs">
                <span className="text-gray-400 flex items-center gap-1.5">
                  <Users className="w-4 h-4 text-indigo-400" /> Sisa Kuota
                </span>
                <span className="font-bold text-indigo-300">
                  {Math.max(0, event.quota - event.registeredCount)} dari {event.quota} kursi
                </span>
              </div>

              {isInactive || isFull ? (
                <div className="p-4 bg-amber-500/20 border border-amber-500/30 rounded-xl text-amber-300 text-xs text-center font-medium">
                  {isInactive ? 'Pendaftaran event ini telah ditutup.' : 'Maaf, kuota pendaftaran telah penuh.'}
                </div>
              ) : (
                /* Registration Form */
                <form onSubmit={handleSubmit} className="space-y-4">
                  {formError && (
                    <div className="p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-xs flex items-center gap-2">
                      <ShieldAlert className="w-4 h-4 shrink-0" />
                      <span>{formError}</span>
                    </div>
                  )}

                  {/* Full Name */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                      <User className="w-3.5 h-3.5 text-indigo-400" />
                      Nama Lengkap <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Contoh: Budi Santoso"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full bg-gray-900/90 text-xs text-white px-3.5 py-2.5 rounded-xl border border-gray-700/80 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-500"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                      <Mail className="w-3.5 h-3.5 text-indigo-400" />
                      Alamat Email (Untuk Kirim Tiket) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="contoh: budi@company.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-gray-900/90 text-xs text-white px-3.5 py-2.5 rounded-xl border border-gray-700/80 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-500"
                    />
                  </div>

                  {/* WhatsApp */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                      <Phone className="w-3.5 h-3.5 text-indigo-400" />
                      Nomor WhatsApp (Aktif) <span className="text-red-400">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="Contoh: 081234567890"
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({ ...formData, whatsapp: e.target.value })}
                      className="w-full bg-gray-900/90 text-xs text-white px-3.5 py-2.5 rounded-xl border border-gray-700/80 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-500"
                    />
                  </div>

                  {/* Institution / Company (Optional) */}
                  <div>
                    <label className="block text-xs font-semibold text-gray-300 mb-1.5 flex items-center gap-1.5">
                      <Building className="w-3.5 h-3.5 text-indigo-400" />
                      Instansi / Perusahaan <span className="text-gray-500 text-[10px] font-normal">(Opsional)</span>
                    </label>
                    <input
                      type="text"
                      placeholder="Contoh: PT Tech Nusantara / UI"
                      value={formData.institution}
                      onChange={(e) => setFormData({ ...formData, institution: e.target.value })}
                      className="w-full bg-gray-900/90 text-xs text-white px-3.5 py-2.5 rounded-xl border border-gray-700/80 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-500"
                    />
                  </div>

                  {/* Consent Checkbox */}
                  <div className="pt-2">
                    <label className="flex items-start gap-2.5 cursor-pointer text-[11px] text-gray-300">
                      <input
                        type="checkbox"
                        checked={formData.consentGiven}
                        onChange={(e) => setFormData({ ...formData, consentGiven: e.target.checked })}
                        className="mt-0.5 w-4 h-4 rounded text-indigo-600 focus:ring-indigo-500 border-gray-700 bg-gray-900"
                      />
                      <span>
                        Saya bersedia data diri saya disimpan dan dihubungi oleh tim perusahaan untuk informasi event & promo mendatang. <span className="text-red-400">*</span>
                      </span>
                    </label>
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full py-3 px-4 bg-gradient-to-r from-indigo-600 via-indigo-500 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-indigo-600/30 active:scale-98 transition-all disabled:opacity-50 flex items-center justify-center gap-2 mt-4"
                  >
                    <Ticket className="w-4 h-4" />
                    <span>{submitting ? 'Memproses E-Tiket...' : 'Dapatkan Tiket Gratis'}</span>
                  </button>
                </form>
              )}
            </div>
          </div>

        </div>
      )}
    </div>
  );
}
