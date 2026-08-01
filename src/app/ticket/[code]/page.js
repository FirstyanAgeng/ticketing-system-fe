'use client';

import { useEffect, useState, use } from 'react';
import { fetchTicketByCode } from '@/lib/api';
import TicketCard from '@/components/TicketCard';
import { ArrowLeft, AlertCircle, Ticket } from 'lucide-react';
import Link from 'next/link';

export default function StandaloneTicketPage({ params }) {
  const resolvedParams = use(params);
  const code = resolvedParams.code;

  const [ticket, setTicket] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const loadTicket = async () => {
      setLoading(true);
      try {
        const res = await fetchTicketByCode(code);
        setTicket(res.data);
      } catch (err) {
        setError(err.message || 'Tiket tidak ditemukan');
      } finally {
        setLoading(false);
      }
    };

    if (code) loadTicket();
  }, [code]);

  if (loading) {
    return (
      <div className="max-w-md mx-auto py-12 space-y-4 text-center">
        <div className="glass-panel p-8 rounded-2xl animate-pulse space-y-4">
          <Ticket className="w-10 h-10 text-indigo-400 mx-auto" />
          <p className="text-xs text-gray-400">Memuat data E-Tiket {code}...</p>
        </div>
      </div>
    );
  }

  if (error || !ticket) {
    return (
      <div className="max-w-md mx-auto py-12">
        <div className="glass-panel p-8 rounded-2xl border border-red-500/30 text-center space-y-4">
          <AlertCircle className="w-10 h-10 text-red-400 mx-auto" />
          <h2 className="text-lg font-bold text-white">Tiket Tidak Ditemukan</h2>
          <p className="text-xs text-gray-400">
            Kode tiket <strong className="font-mono text-indigo-300">{code}</strong> tidak terdaftar dalam sistem.
          </p>
          <Link
            href="/"
            className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-gray-800 hover:bg-gray-700 text-white text-xs font-semibold rounded-xl border border-gray-700"
          >
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-xs font-semibold text-gray-400 hover:text-white transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
      </div>

      <TicketCard ticket={ticket} />
    </div>
  );
}
