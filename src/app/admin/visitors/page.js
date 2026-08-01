'use client';

import { useEffect, useState } from 'react';
import { fetchVisitors, fetchEvents, processCheckInApi, deleteVisitorApi, getExportUrl } from '@/lib/api';
import Link from 'next/link';
import { Users, Download, Search, Filter, ArrowLeft, CheckCircle2, Clock, Trash2, Eye, Mail, Building, Phone, Calendar } from 'lucide-react';

export default function AdminVisitorsPage() {
  const [visitors, setVisitors] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Filters
  const [selectedEventId, setSelectedEventId] = useState('');
  const [selectedStatus, setSelectedStatus] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  const loadData = async () => {
    setLoading(true);
    try {
      const [visRes, evtRes] = await Promise.all([
        fetchVisitors({ eventId: selectedEventId, search: searchQuery, status: selectedStatus }),
        fetchEvents()
      ]);
      setVisitors(visRes.data || []);
      setEvents(evtRes.data || []);
    } catch (err) {
      console.error('Error fetching visitors:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [selectedEventId, selectedStatus]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    loadData();
  };

  const handleToggleCheckIn = async (ticketCode) => {
    try {
      const res = await processCheckInApi(ticketCode);
      if (res.success) {
        loadData();
      } else {
        alert(res.message);
      }
    } catch (err) {
      alert('Gagal memperbarui status check-in');
    }
  };

  const handleDeleteVisitor = async (id, name) => {
    if (confirm(`Hapus data visitor "${name}" dari database?`)) {
      try {
        await deleteVisitorApi(id);
        loadData();
      } catch (err) {
        alert('Gagal menghapus visitor');
      }
    }
  };

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Link href="/admin" className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mb-2">
            <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Dashboard
          </Link>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <Users className="w-6 h-6 text-purple-400" />
            Database Visitor Leads & Export Data
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Kelola database pendaftar event, status kehadiran, serta unduh data dalam format Excel / CSV.
          </p>
        </div>

        {/* Export Buttons */}
        <div className="flex items-center gap-2">
          <a
            href={getExportUrl(selectedEventId, 'xlsx')}
            download
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-600/20 active:scale-98 transition-all"
          >
            <Download className="w-4 h-4" />
            <span>Export Excel (.xlsx)</span>
          </a>

          <a
            href={getExportUrl(selectedEventId, 'csv')}
            download
            className="flex items-center gap-2 px-3.5 py-2.5 bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 rounded-xl text-xs font-bold active:scale-98 transition-all"
          >
            <Download className="w-4 h-4 text-purple-400" />
            <span>CSV</span>
          </a>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="glass-panel p-4 rounded-2xl border border-gray-800 flex flex-col md:flex-row items-center justify-between gap-4 text-xs">
        <form onSubmit={handleSearchSubmit} className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Cari Nama / Email / WA / Kode Tiket / Perusahaan..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full bg-gray-900 text-gray-200 pl-9 pr-4 py-2.5 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500 placeholder-gray-500"
          />
          <Search className="w-4 h-4 text-gray-400 absolute left-3 top-3" />
        </form>

        <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
          {/* Event Selector */}
          <div className="flex items-center gap-2">
            <Filter className="w-4 h-4 text-indigo-400" />
            <select
              value={selectedEventId}
              onChange={(e) => setSelectedEventId(e.target.value)}
              className="bg-gray-900 text-gray-200 py-2.5 px-3 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
            >
              <option value="">Semua Event</option>
              {events.map((evt) => (
                <option key={evt._id} value={evt._id}>{evt.title}</option>
              ))}
            </select>
          </div>

          {/* Status Selector */}
          <select
            value={selectedStatus}
            onChange={(e) => setSelectedStatus(e.target.value)}
            className="bg-gray-900 text-gray-200 py-2.5 px-3 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500"
          >
            <option value="">Semua Status Kehadiran</option>
            <option value="Terdaftar">Terdaftar (Belum Check-in)</option>
            <option value="Hadir">Hadir (Sudah Check-in)</option>
          </select>
        </div>
      </div>

      {/* Visitor Table */}
      <div className="glass-panel rounded-2xl overflow-hidden border border-gray-800">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-gray-300">
            <thead className="bg-gray-900/90 text-gray-400 uppercase font-mono border-b border-gray-800 text-[10px] tracking-wider">
              <tr>
                <th className="p-4">Kode Tiket</th>
                <th className="p-4">Visitor Lead</th>
                <th className="p-4">Kontak</th>
                <th className="p-4">Instansi / Perusahaan</th>
                <th className="p-4">Event</th>
                <th className="p-4 text-center">Status</th>
                <th className="p-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-800/60">
              {loading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-gray-500">
                    Memuat database visitor...
                  </td>
                </tr>
              ) : visitors.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-gray-500">
                    Tidak ada data visitor sesuai filter.
                  </td>
                </tr>
              ) : (
                visitors.map((v) => (
                  <tr key={v._id} className="hover:bg-gray-800/40 transition-colors">
                    <td className="p-4 font-mono font-bold text-indigo-300 whitespace-nowrap">
                      {v.ticketCode}
                    </td>

                    <td className="p-4 font-semibold text-white">
                      <div>{v.fullName}</div>
                      <span className="text-[10px] text-gray-500 block">
                        Daftar: {new Date(v.registeredAt).toLocaleDateString('id-ID')}
                      </span>
                    </td>

                    <td className="p-4 space-y-0.5">
                      <div className="flex items-center gap-1.5 text-gray-300">
                        <Mail className="w-3 h-3 text-indigo-400 shrink-0" />
                        <span>{v.email}</span>
                      </div>
                      <div className="flex items-center gap-1.5 text-gray-400 text-[11px]">
                        <Phone className="w-3 h-3 text-emerald-400 shrink-0" />
                        <span>{v.whatsapp}</span>
                      </div>
                    </td>

                    <td className="p-4">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-gray-900 border border-gray-800 font-medium text-gray-200">
                        <Building className="w-3 h-3 text-amber-400 shrink-0" />
                        {v.institution || '-'}
                      </span>
                    </td>

                    <td className="p-4 max-w-xs">
                      <span className="line-clamp-1 font-medium text-gray-200">{v.eventName}</span>
                    </td>

                    <td className="p-4 text-center">
                      <span
                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[10px] font-bold ${
                          v.status === 'Hadir'
                            ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                            : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                        }`}
                      >
                        {v.status === 'Hadir' ? <CheckCircle2 className="w-3 h-3" /> : <Clock className="w-3 h-3" />}
                        {v.status}
                      </span>
                    </td>

                    <td className="p-4 text-right">
                      <div className="flex items-center justify-end gap-1.5">
                        <Link
                          href={`/ticket/${v.ticketCode}`}
                          target="_blank"
                          className="p-2 bg-gray-800 hover:bg-gray-700 text-gray-300 rounded-lg border border-gray-700"
                          title="Lihat Tiket"
                        >
                          <Eye className="w-3.5 h-3.5" />
                        </Link>

                        {v.status === 'Terdaftar' && (
                          <button
                            onClick={() => handleToggleCheckIn(v.ticketCode)}
                            className="p-2 bg-emerald-600/20 hover:bg-emerald-600/30 text-emerald-400 rounded-lg border border-emerald-500/30"
                            title="Tandai Hadir"
                          >
                            <CheckCircle2 className="w-3.5 h-3.5" />
                          </button>
                        )}

                        <button
                          onClick={() => handleDeleteVisitor(v._id, v.fullName)}
                          className="p-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 rounded-lg border border-red-500/20"
                          title="Hapus Lead"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
