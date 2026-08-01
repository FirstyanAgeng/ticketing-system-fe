'use client';

import { useState } from 'react';
import QRScanner from '@/components/QRScanner';
import { processCheckInApi } from '@/lib/api';
import Link from 'next/link';
import { QrCode, ArrowLeft, CheckCircle2, AlertTriangle, XCircle, User, Mail, Building, Ticket, Calendar, Clock } from 'lucide-react';

export default function AdminCheckInPage() {
  const [lastResult, setLastResult] = useState(null);
  const [recentCheckIns, setRecentCheckIns] = useState([]);
  const [verifying, setSubmitting] = useState(false);

  const handleScanSuccess = async (decodedCode, onErrorCallback) => {
    setSubmitting(true);
    try {
      const res = await processCheckInApi(decodedCode);
      setLastResult(res);

      if (res.success && res.data) {
        setRecentCheckIns((prev) => [res.data, ...prev.filter((i) => i._id !== res.data._id)]);
      } else {
        if (onErrorCallback) onErrorCallback();
      }
    } catch (err) {
      setLastResult({
        success: false,
        reason: 'ERROR',
        message: 'Gagal terhubung ke server verifikasi.'
      });
      if (onErrorCallback) onErrorCallback();
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <div>
        <Link href="/admin" className="text-xs text-gray-400 hover:text-white flex items-center gap-1 mb-2">
          <ArrowLeft className="w-3.5 h-3.5" /> Kembali ke Dashboard Admin
        </Link>
        <h1 className="text-2xl font-extrabold text-white flex items-center gap-2">
          <QrCode className="w-6 h-6 text-emerald-400" />
          Sistem Check-in Hari H (On-site Scanner)
        </h1>
        <p className="text-xs text-gray-400 mt-1">
          Memindai QR Code atau memasukkan kode tiket secara manual untuk validasi kehadiran visitor secara real-time.
        </p>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Scanner */}
        <div className="lg:col-span-6 space-y-6">
          <QRScanner onScanSuccess={handleScanSuccess} />
        </div>

        {/* Right Column: Instant Verification Result Card */}
        <div className="lg:col-span-6 space-y-6">
          {verifying ? (
            <div className="glass-panel p-8 rounded-2xl border border-indigo-500/30 text-center space-y-3 animate-pulse">
              <QrCode className="w-10 h-10 text-indigo-400 mx-auto animate-spin" />
              <p className="text-xs text-gray-300 font-semibold">Memverifikasi kode tiket...</p>
            </div>
          ) : lastResult ? (
            <div
              className={`glass-card p-6 rounded-2xl border shadow-2xl space-y-4 ${
                lastResult.success
                  ? 'border-emerald-500/50 bg-emerald-950/20'
                  : lastResult.reason === 'ALREADY_USED'
                  ? 'border-amber-500/50 bg-amber-950/20'
                  : 'border-red-500/50 bg-red-950/20'
              }`}
            >
              {/* Status Header */}
              <div className="flex items-center gap-3 border-b border-gray-800 pb-4">
                {lastResult.success ? (
                  <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                    <CheckCircle2 className="w-7 h-7" />
                  </div>
                ) : lastResult.reason === 'ALREADY_USED' ? (
                  <div className="w-12 h-12 rounded-full bg-amber-500/20 text-amber-400 flex items-center justify-center shrink-0">
                    <AlertTriangle className="w-7 h-7" />
                  </div>
                ) : (
                  <div className="w-12 h-12 rounded-full bg-red-500/20 text-red-400 flex items-center justify-center shrink-0">
                    <XCircle className="w-7 h-7" />
                  </div>
                )}

                <div>
                  <h3
                    className={`text-lg font-extrabold ${
                      lastResult.success
                        ? 'text-emerald-400'
                        : lastResult.reason === 'ALREADY_USED'
                        ? 'text-amber-400'
                        : 'text-red-400'
                    }`}
                  >
                    {lastResult.success
                      ? 'TIKET VALID — CHECK-IN BERHASIL'
                      : lastResult.reason === 'ALREADY_USED'
                      ? 'TIKET SUDAH DIGUNAKAN'
                      : 'TIKET TIDAK VALID / TIDAK DITEMUKAN'}
                  </h3>
                  <p className="text-xs text-gray-300 mt-0.5">{lastResult.message}</p>
                </div>
              </div>

              {/* Visitor Details if present */}
              {lastResult.visitor || lastResult.data ? (
                (() => {
                  const vis = lastResult.visitor || lastResult.data;
                  return (
                    <div className="space-y-2 text-xs bg-gray-900/90 p-4 rounded-xl border border-gray-800">
                      <div className="flex justify-between items-center py-1 border-b border-gray-800">
                        <span className="text-gray-400 flex items-center gap-1.5">
                          <Ticket className="w-3.5 h-3.5 text-indigo-400" /> Kode Tiket
                        </span>
                        <span className="font-mono font-bold text-indigo-300">{vis.ticketCode}</span>
                      </div>

                      <div className="flex justify-between items-center py-1 border-b border-gray-800">
                        <span className="text-gray-400 flex items-center gap-1.5">
                          <User className="w-3.5 h-3.5 text-indigo-400" /> Nama Visitor
                        </span>
                        <span className="font-bold text-white">{vis.fullName}</span>
                      </div>

                      <div className="flex justify-between items-center py-1 border-b border-gray-800">
                        <span className="text-gray-400 flex items-center gap-1.5">
                          <Mail className="w-3.5 h-3.5 text-indigo-400" /> Email
                        </span>
                        <span className="text-gray-300">{vis.email}</span>
                      </div>

                      <div className="flex justify-between items-center py-1">
                        <span className="text-gray-400 flex items-center gap-1.5">
                          <Building className="w-3.5 h-3.5 text-indigo-400" /> Instansi
                        </span>
                        <span className="text-gray-300">{vis.institution || '-'}</span>
                      </div>
                    </div>
                  );
                })()
              ) : null}
            </div>
          ) : (
            <div className="glass-panel p-8 rounded-2xl border border-gray-800 text-center space-y-3">
              <QrCode className="w-12 h-12 text-gray-600 mx-auto" />
              <h3 className="text-base font-bold text-white">Siap Memindai QR Code</h3>
              <p className="text-xs text-gray-400">
                Arahkan kamera ke QR Code E-Tiket milik pengunjung untuk memvalidasi kedatangan.
              </p>
            </div>
          )}

          {/* Recent Check-ins Stream */}
          {recentCheckIns.length > 0 && (
            <div className="glass-panel p-5 rounded-2xl border border-gray-800 space-y-3">
              <h4 className="text-xs font-bold text-gray-300 flex items-center gap-1.5 uppercase font-mono tracking-wider">
                <Clock className="w-4 h-4 text-emerald-400" />
                Daftar Visitor Hadir Terbaru Hari Ini
              </h4>

              <div className="space-y-2 max-h-48 overflow-y-auto">
                {recentCheckIns.map((item) => (
                  <div key={item._id} className="p-2.5 bg-gray-900/80 rounded-xl border border-gray-800 flex items-center justify-between text-xs">
                    <div>
                      <span className="font-bold text-white block">{item.fullName}</span>
                      <span className="text-[10px] text-gray-400">{item.institution || '-'}</span>
                    </div>
                    <span className="font-mono text-[10px] text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded font-bold">
                      {new Date(item.checkInAt || Date.now()).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
