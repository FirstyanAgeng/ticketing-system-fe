'use client';

import Link from 'next/link';
import { Calendar, Clock, MapPin, Users, Ticket, ArrowRight } from 'lucide-react';

export default function EventCard({ event }) {
  const isFull = event.registeredCount >= event.quota;
  const isInactive = event.status !== 'Active';
  const percentage = Math.min(100, Math.round((event.registeredCount / event.quota) * 100));

  return (
    <div className="glass-panel glass-panel-hover rounded-2xl overflow-hidden flex flex-col h-full border border-gray-800/80">
      {/* Poster Image Header */}
      <div className="relative h-48 w-full overflow-hidden bg-gray-900">
        <img
          src={event.poster || "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=1000&auto=format&fit=crop&q=80"}
          alt={event.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-gray-950 via-gray-950/40 to-transparent" />

        {/* Category & Status Badge */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase bg-black/60 backdrop-blur-md text-indigo-300 border border-indigo-500/30">
            {event.category || 'Event'}
          </span>

          <span
            className={`px-2.5 py-1 rounded-full text-[10px] font-bold tracking-wider uppercase backdrop-blur-md ${
              event.status === 'Active'
                ? isFull
                  ? 'bg-amber-500/80 text-white'
                  : 'bg-emerald-500/80 text-white'
                : 'bg-red-500/80 text-white'
            }`}
          >
            {event.status === 'Active' ? (isFull ? 'Kuota Habis' : 'Pendaftaran Buka') : event.status}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="text-base font-bold text-white line-clamp-2 hover:text-indigo-300 transition-colors">
            {event.title}
          </h3>

          <p className="text-xs text-gray-400 line-clamp-2 mt-2 leading-relaxed">
            {event.description}
          </p>

          <div className="mt-4 space-y-2 text-xs text-gray-300">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{event.date}</span>
            </div>

            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
              <span>{event.time}</span>
            </div>

            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-indigo-400 shrink-0 mt-0.5" />
              <span className="line-clamp-1">{event.location}</span>
            </div>
          </div>
        </div>

        {/* Quota Progress & CTA */}
        <div className="pt-3 border-t border-gray-800/80 space-y-3">
          <div>
            <div className="flex justify-between items-center text-[11px] text-gray-400 mb-1">
              <span className="flex items-center gap-1">
                <Users className="w-3 h-3 text-indigo-400" /> Kuota Terisi
              </span>
              <span className="font-semibold text-gray-200">
                {event.registeredCount} / {event.quota}
              </span>
            </div>
            <div className="w-full bg-gray-800 h-1.5 rounded-full overflow-hidden">
              <div
                className={`h-full rounded-full transition-all duration-500 ${
                  percentage >= 90 ? 'bg-amber-500' : 'bg-indigo-500'
                }`}
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <Link
            href={`/events/${event._id}`}
            className={`w-full py-2.5 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
              isInactive || isFull
                ? 'bg-gray-800 text-gray-400 border border-gray-700 cursor-not-allowed'
                : 'bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white shadow-lg shadow-indigo-600/20 active:scale-98'
            }`}
          >
            <Ticket className="w-4 h-4" />
            <span>{isInactive ? 'Tutup' : isFull ? 'Lihat Detail Event' : 'Dapatkan Tiket Gratis'}</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
