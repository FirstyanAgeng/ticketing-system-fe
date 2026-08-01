'use client';

import { useEffect, useState } from 'react';
import { fetchDashboardStats, fetchEvents, fetchVisitors } from '@/lib/api';
import Link from 'next/link';
import { LayoutDashboard, Users, Calendar, CheckCircle2, Building2, QrCode, Download, Plus, ArrowRight, RefreshCw, Ticket } from 'lucide-react';

export default function AdminDashboardPage() {
  const [stats, setStats] = useState(null);
  const [recentVisitors, setRecentVisitors] = useState([]);
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadDashboardData = async () => {
    setLoading(true);
    try {
      const [statsRes, visitorsRes, eventsRes] = await Promise.all([
        fetchDashboardStats(),
        fetchVisitors(),
        fetchEvents()
      ]);
      setStats(statsRes.data);
      setRecentVisitors((visitorsRes.data || []).slice(0, 5));
      setEvents(eventsRes.data || []);
    } catch (err) {
      console.error('Failed to load dashboard stats:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadDashboardData();
  }, []);

  return (
    <div className="space-y-8">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
            <LayoutDashboard className="w-6 h-6 text-indigo-400" />
            Dashboard Management Admin
          </h1>
          <p className="text-xs text-gray-400 mt-1">
            Ringkasan performa event, lead database pengunjung, dan status kehadiran real-time.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={loadDashboardData}
            className="p-2.5 bg-gray-900 hover:bg-gray-800 text-gray-300 rounded-xl border border-gray-800 transition-colors"
            title="Refresh Data"
          >
            <RefreshCw className={`w-4 h-4 ${loading ? 'animate-spin' : ''}`} />
          </button>

          <Link
            href="/admin/events"
            className="flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-indigo-600/20 transition-all"
          >
            <Plus className="w-4 h-4" />
            <span>Buat Event Baru</span>
          </Link>

          <Link
            href="/admin/checkin"
            className="flex items-center gap-2 px-4 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold shadow-lg shadow-emerald-600/20 transition-all"
          >
            <QrCode className="w-4 h-4" />
            <span>Check-In Scan</span>
          </Link>
        </div>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Total Events */}
        <div className="glass-panel p-5 rounded-2xl border border-indigo-500/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-gray-400 block uppercase font-mono">Total Event</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{loading ? '...' : stats?.totalEvents || 0}</span>
            <span className="text-[10px] text-indigo-400 mt-0.5 block">Event aktif & terdaftar</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-indigo-500/20 text-indigo-400 flex items-center justify-center">
            <Calendar className="w-6 h-6" />
          </div>
        </div>

        {/* Total Visitor Leads */}
        <div className="glass-panel p-5 rounded-2xl border border-purple-500/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-gray-400 block uppercase font-mono">Total Visitor Leads</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{loading ? '...' : stats?.totalVisitors || 0}</span>
            <span className="text-[10px] text-purple-400 mt-0.5 block">Pendaftar terverifikasi</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-purple-500/20 text-purple-400 flex items-center justify-center">
            <Users className="w-6 h-6" />
          </div>
        </div>

        {/* Attendance Rate */}
        <div className="glass-panel p-5 rounded-2xl border border-emerald-500/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-gray-400 block uppercase font-mono">Tingkat Kehadiran</span>
            <span className="text-2xl font-extrabold text-emerald-400 mt-1 block">{loading ? '...' : `${stats?.attendanceRate || 0}%`}</span>
            <span className="text-[10px] text-emerald-300 mt-0.5 block">{stats?.totalAttended || 0} visitor telah check-in</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" />
          </div>
        </div>

        {/* Unique Companies */}
        <div className="glass-panel p-5 rounded-2xl border border-amber-500/20 flex items-center justify-between">
          <div>
            <span className="text-[11px] font-semibold text-gray-400 block uppercase font-mono">Instansi / Perusahaan</span>
            <span className="text-2xl font-extrabold text-white mt-1 block">{loading ? '...' : stats?.uniqueInstitutions || 0}</span>
            <span className="text-[10px] text-amber-400 mt-0.5 block">Organisasi terwakili</span>
          </div>
          <div className="w-12 h-12 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
            <Building2 className="w-6 h-6" />
          </div>
        </div>
      </div>

      {/* Quick Navigation Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        
        {/* Manage Events Shortcut */}
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-indigo-400" />
              Kelola Event (CRUD)
            </h2>
            <Link href="/admin/events" className="text-xs text-indigo-400 hover:underline flex items-center gap-1">
              Lihat Semua <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2">
            {events.slice(0, 3).map((e) => (
              <div key={e._id} className="p-3 bg-gray-900/80 rounded-xl border border-gray-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white block">{e.title}</span>
                  <span className="text-[10px] text-gray-400">📅 {e.date} | 👥 {e.registeredCount}/{e.quota} Terisi</span>
                </div>
                <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${e.status === 'Active' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-gray-800 text-gray-400'}`}>
                  {e.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Visitor Lead Database Shortcut */}
        <div className="glass-panel p-6 rounded-2xl border border-gray-800 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Users className="w-5 h-5 text-purple-400" />
              Database Visitor & Export Data
            </h2>
            <Link href="/admin/visitors" className="text-xs text-purple-400 hover:underline flex items-center gap-1">
              Buka Database <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="space-y-2">
            {recentVisitors.map((v) => (
              <div key={v._id} className="p-3 bg-gray-900/80 rounded-xl border border-gray-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white block">{v.fullName}</span>
                  <span className="text-[10px] text-gray-400">{v.email} • {v.institution}</span>
                </div>
                <span className="font-mono text-[10px] text-indigo-300 font-bold bg-indigo-500/10 px-2 py-0.5 rounded">
                  {v.ticketCode}
                </span>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
