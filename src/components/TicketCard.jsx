'use client';

import { useState, useRef } from 'react';
import QRCode from 'react-qr-code';
import { Download, Share2, Mail, Printer, CheckCircle2, Clock, Calendar, MapPin, Building, User, Phone } from 'lucide-react';
import html2canvas from 'html2canvas';

export default function TicketCard({ ticket, emailResult }) {
  const ticketRef = useRef(null);
  const [downloading, setDownloading] = useState(false);
  const [showEmailModal, setShowEmailModal] = useState(false);

  if (!ticket) return null;

  const isAttended = ticket.status === 'Hadir';

  // Download ticket as PNG Image
  const handleDownload = async () => {
    if (!ticketRef.current) return;
    setDownloading(true);
    try {
      const canvas = await html2canvas(ticketRef.current, {
        scale: 2,
        backgroundColor: '#0b0f17',
        useCORS: true
      });
      const image = canvas.toDataURL('image/png');
      const link = document.createElement('a');
      link.href = image;
      link.download = `E-Ticket_${ticket.ticketCode}_${ticket.fullName.replace(/\s+/g, '_')}.png`;
      link.click();
    } catch (err) {
      console.error('Failed to capture ticket image:', err);
    } finally {
      setDownloading(false);
    }
  };

  // WhatsApp share link
  const handleWhatsAppShare = () => {
    const text = `Halo, ini E-Tiket Resmi Saya:\n\n*Event:* ${ticket.eventName}\n*Nama:* ${ticket.fullName}\n*Kode Tiket:* ${ticket.ticketCode}\n*Status:* ${ticket.status}\n\nTiket ini dapat dipindai saat masuk event!`;
    const waUrl = `https://wa.me/${ticket.whatsapp}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank');
  };

  // Print ticket
  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full max-w-md mx-auto">
      {/* Action Toolbar */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-6 print:hidden">
        <button
          onClick={handleDownload}
          disabled={downloading}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-medium shadow-md shadow-indigo-600/20 transition-all active:scale-95 disabled:opacity-50"
        >
          <Download className="w-4 h-4" />
          {downloading ? 'Mengunduh...' : 'Unduh Gambar'}
        </button>

        <button
          onClick={handleWhatsAppShare}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-medium shadow-md shadow-emerald-600/20 transition-all active:scale-95"
        >
          <Share2 className="w-4 h-4" />
          Kirim WA
        </button>

        <button
          onClick={() => setShowEmailModal(true)}
          className="flex items-center gap-2 px-3.5 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 text-xs font-medium transition-all active:scale-95"
        >
          <Mail className="w-4 h-4 text-indigo-400" />
          Pratinjau Email
        </button>

        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-800 hover:bg-gray-700 text-gray-200 border border-gray-700 text-xs font-medium transition-all active:scale-95"
        >
          <Printer className="w-4 h-4" />
          Cetak
        </button>
      </div>

      {/* Main Ticket Display Card */}
      <div
        ref={ticketRef}
        className="glass-card rounded-2xl overflow-hidden shadow-2xl border border-indigo-500/30 text-gray-100 p-6 relative"
      >
        {/* Top Header */}
        <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-5">
          <div>
            <span className="text-[10px] font-mono tracking-widest uppercase text-indigo-400 font-bold block">
              OFFICIAL E-TICKET
            </span>
            <h2 className="text-xl font-extrabold text-white tracking-tight">
              {ticket.eventName}
            </h2>
          </div>
          <div>
            <span
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${
                isAttended
                  ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/30'
                  : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
              }`}
            >
              {isAttended ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Hadir
                </>
              ) : (
                <>
                  <Clock className="w-3.5 h-3.5" />
                  Terdaftar
                </>
              )}
            </span>
          </div>
        </div>

        {/* QR Code Section */}
        <div className="flex flex-col items-center justify-center my-4 bg-gray-900/90 rounded-xl p-5 border border-gray-800">
          <div className="p-3 bg-white rounded-xl shadow-inner mb-3">
            <QRCode value={ticket.ticketCode} size={160} level="H" />
          </div>
          <div className="text-center">
            <span className="text-[10px] text-gray-400 tracking-wider font-mono uppercase block">
              KODE TIKET UNIK
            </span>
            <span className="text-xl font-mono font-extrabold tracking-widest text-indigo-300">
              {ticket.ticketCode}
            </span>
          </div>
        </div>

        {/* Dashed Separator */}
        <div className="ticket-dashed-divider my-5"></div>

        {/* Visitor Info Details */}
        <div className="space-y-3 text-xs mb-5">
          <div className="flex items-center justify-between py-1 border-b border-gray-800/60">
            <span className="text-gray-400 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-indigo-400" /> Nama Lengkap
            </span>
            <span className="font-semibold text-white text-right">{ticket.fullName}</span>
          </div>

          <div className="flex items-center justify-between py-1 border-b border-gray-800/60">
            <span className="text-gray-400 flex items-center gap-1.5">
              <Mail className="w-3.5 h-3.5 text-indigo-400" /> Email
            </span>
            <span className="font-medium text-gray-200 text-right">{ticket.email}</span>
          </div>

          <div className="flex items-center justify-between py-1 border-b border-gray-800/60">
            <span className="text-gray-400 flex items-center gap-1.5">
              <Phone className="w-3.5 h-3.5 text-indigo-400" /> WhatsApp
            </span>
            <span className="font-medium text-gray-200 text-right">{ticket.whatsapp}</span>
          </div>

          <div className="flex items-center justify-between py-1 border-b border-gray-800/60">
            <span className="text-gray-400 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5 text-indigo-400" /> Instansi / Perusahaan
            </span>
            <span className="font-medium text-gray-200 text-right">{ticket.institution || '-'}</span>
          </div>
        </div>

        {/* Event Schedule Info */}
        {ticket.eventDetails && (
          <div className="bg-indigo-950/30 rounded-xl p-3.5 border border-indigo-800/30 text-xs space-y-2">
            <div className="flex items-center gap-2 text-indigo-200">
              <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{ticket.eventDetails.date} ({ticket.eventDetails.time})</span>
            </div>
            <div className="flex items-start gap-2 text-indigo-200">
              <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
              <span className="line-clamp-2">{ticket.eventDetails.location}</span>
            </div>
          </div>
        )}

        {/* Footer info */}
        <div className="mt-5 text-center text-[10px] text-gray-500 font-mono">
          Diterbitkan pada: {new Date(ticket.registeredAt).toLocaleString('id-ID')}
        </div>
      </div>

      {/* Email Preview Modal */}
      {showEmailModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="glass-panel w-full max-w-2xl rounded-2xl p-6 border border-gray-700 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-gray-800 pb-4 mb-4">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Mail className="w-5 h-5 text-indigo-400" />
                Salinan Email E-Tiket Visitor
              </h3>
              <button
                onClick={() => setShowEmailModal(false)}
                className="text-gray-400 hover:text-white text-sm px-2 py-1 bg-gray-800 rounded-lg"
              >
                Tutup
              </button>
            </div>

            <div className="bg-white rounded-xl p-4 text-black text-xs">
              <div
                dangerouslySetInnerHTML={{
                  __html: emailResult?.htmlContent || `
                    <div style="font-family: sans-serif; padding: 20px;">
                      <h2>E-Tiket Event Resmi</h2>
                      <p>Halo <strong>${ticket.fullName}</strong>,</p>
                      <p>Pendaftaran Anda untuk event <strong>${ticket.eventName}</strong> telah berhasil.</p>
                      <p>Kode Tiket Anda: <strong>${ticket.ticketCode}</strong></p>
                    </div>
                  `
                }}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
