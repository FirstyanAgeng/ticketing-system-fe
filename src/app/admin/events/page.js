'use client';

import { useEffect, useState } from 'react';
import { fetchEvents, createEventApi, updateEventApi, deleteEventApi } from '@/lib/api';
import { Calendar, Plus, Edit2, Trash2, ArrowLeft, X, Check, Users, MapPin, Clock, AlertCircle } from 'lucide-react';
import Link from 'next/link';

export default function AdminEventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Modal State
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingEvent, setEditingEvent] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  // Form State
  const [form, setForm] = useState({
    title: '',
    description: '',
    date: '',
    time: '',
    location: '',
    poster: '',
    quota: 100,
    category: 'Teknologi',
    status: 'Active'
  });

  const loadEvents = async () => {
    setLoading(true);
    try {
      const res = await fetchEvents();
      setEvents(res.data || []);
    } catch (err) {
      setError('Gagal memuat daftar event.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEvents();
  }, []);

  const openCreateModal = () => {
    setEditingEvent(null);
    setForm({
      title: '',
      description: '',
      date: new Date().toISOString().split('T')[0],
      time: '09:00 - 15:00 WIB',
      location: 'Grand Ballroom Jakarta',
      poster: 'https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&auto=format&fit=crop&q=80',
      quota: 100,
      category: 'Teknologi',
      status: 'Active'
    });
    setIsModalOpen(true);
  };

  const openEditModal = (event) => {
    setEditingEvent(event);
    setForm({
      title: event.title,
      description: event.description,
      date: event.date,
      time: event.time,
      location: event.location,
      poster: event.poster,
      quota: event.quota,
      category: event.category || 'General',
      status: event.status
    });
    setIsModalOpen(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editingEvent) {
        await updateEventApi(editingEvent._id, form);
      } else {
        await createEventApi(form);
      }
      setIsModalOpen(false);
      loadEvents();
    } catch (err) {
      alert(err.message || 'Gagal menyimpan event');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDelete = async (id, title) => {
    if (confirm(`Apakah Anda yakin ingin menghapus event "${title}"?\n\nPerhatian: Seluruh data visitor terdaftar pada event ini juga akan terhapus.`)) {
      try {
        await deleteEventApi(id);
        loadEvents();
      } catch (err) {
        alert(err.message || 'Gagal menghapus event');
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link href="/admin" className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mb-2">
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Dashboard
          </Link>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" />
            Manajemen Event (CRUD)
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Tambah, sunting, atur kuota, dan kelola publikasi event perusahaan.
          </p>
        </div>

        <button
          onClick={openCreateModal}
          className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20 active:scale-98 transition-all"
        >
          <Plus className="w-4 h-4" />
          <span>Buat Event Baru</span>
        </button>
      </div>

      {/* Events Table / Grid */}
      {loading ? (
        <div className="glass-panel p-8 text-center text-xs text-gray-400 rounded-2xl">
          Memuat daftar event...
        </div>
      ) : events.length === 0 ? (
        <div className="glass-panel p-12 text-center rounded-2xl space-y-3">
          <AlertCircle className="w-10 h-10 text-gray-600 mx-auto" />
          <h3 className="text-base font-bold text-white">Belum Ada Event</h3>
          <p className="text-xs text-gray-400">Klik tombol "Buat Event Baru" di atas untuk menambahkan event pertama.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {events.map((evt) => (
            <div key={evt._id} className="glass-panel rounded-2xl overflow-hidden border border-gray-800 flex flex-col justify-between">
              <div>
                <div className="relative h-40 w-full bg-gray-900">
                  <img src={evt.poster} alt={evt.title} className="w-full h-full object-cover" />
                  <div className="absolute top-3 left-3">
                    <span className="px-2.5 py-1 rounded-full text-[10px] font-bold bg-black/60 text-indigo-300 backdrop-blur-md">
                      {evt.category || 'General'}
                    </span>
                  </div>
                  <div className="absolute top-3 right-3">
                    <span className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${evt.status === 'Active' ? 'bg-emerald-500/80 text-white' : 'bg-gray-800 text-gray-300'}`}>
                      {evt.status}
                    </span>
                  </div>
                </div>

                <div className="p-5 space-y-3">
                  <h3 className="font-bold text-white text-base line-clamp-1">{evt.title}</h3>
                  <p className="text-xs text-gray-400 line-clamp-2">{evt.description}</p>

                  <div className="space-y-1.5 text-xs text-gray-300 pt-2 border-t border-gray-800">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>{evt.date} ({evt.time})</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span className="line-clamp-1">{evt.location}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
                      <span>Kuota: {evt.registeredCount} / {evt.quota} Terdaftar</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="p-4 bg-gray-950/60 border-t border-gray-800/80 flex items-center justify-between gap-2">
                <button
                  onClick={() => openEditModal(evt)}
                  className="flex-1 py-2 px-3 bg-gray-800 hover:bg-gray-700 text-gray-200 text-xs font-semibold rounded-xl border border-gray-700 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <Edit2 className="w-3.5 h-3.5 text-indigo-400" /> Edit
                </button>

                <button
                  onClick={() => handleDelete(evt._id, evt.title)}
                  className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-xl border border-red-500/20 transition-colors"
                  title="Hapus Event"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Event Create / Edit Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="glass-panel w-full max-w-lg rounded-2xl p-6 border border-gray-700 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4">
              <h3 className="text-base font-bold text-white">
                {editingEvent ? 'Sunting Event' : 'Buat Event Baru'}
              </h3>
              <button onClick={() => setIsModalOpen(false)} className="text-gray-400 hover:text-white">
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block font-semibold text-gray-300 mb-1">Judul Event *</label>
                <input
                  type="text"
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">Deskripsi Lengkap *</label>
                <textarea
                  required
                  rows={3}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">Tanggal *</label>
                  <input
                    type="date"
                    required
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">Waktu *</label>
                  <input
                    type="text"
                    required
                    placeholder="09:00 - 15:00 WIB"
                    value={form.time}
                    onChange={(e) => setForm({ ...form, time: e.target.value })}
                    className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">Lokasi Venue *</label>
                <input
                  type="text"
                  required
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">Kuota Maksimal *</label>
                  <input
                    type="number"
                    required
                    min={1}
                    value={form.quota}
                    onChange={(e) => setForm({ ...form, quota: e.target.value })}
                    className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                  />
                </div>
                <div>
                  <label className="block font-semibold text-gray-300 mb-1">Kategori</label>
                  <input
                    type="text"
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                  />
                </div>
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">URL Poster Banner</label>
                <input
                  type="text"
                  placeholder="https://images.unsplash.com/..."
                  value={form.poster}
                  onChange={(e) => setForm({ ...form, poster: e.target.value })}
                  className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="block font-semibold text-gray-300 mb-1">Status Event</label>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full bg-gray-900 text-white p-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
                >
                  <option value="Active">Active (Terbuka untuk Pendaftaran)</option>
                  <option value="Draft">Draft (Disembunyikan)</option>
                  <option value="Completed">Completed (Selesai)</option>
                  <option value="Cancelled">Cancelled (Dibatalkan)</option>
                </select>
              </div>

              <div className="pt-4 flex items-center justify-end gap-3 border-t border-gray-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 bg-gray-800 text-gray-300 rounded-xl"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl"
                >
                  {submitting ? 'Menyimpan...' : 'Simpan Event'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
