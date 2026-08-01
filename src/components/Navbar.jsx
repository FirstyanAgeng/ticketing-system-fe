'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Ticket, LayoutDashboard, QrCode, Calendar, Search } from 'lucide-react';
import { useState } from 'react';

export default function Navbar() {
  const pathname = usePathname();
  const [lookupCode, setLookupCode] = useState('');

  const handleLookupSubmit = (e) => {
    e.preventDefault();
    if (lookupCode.trim()) {
      window.location.href = `/ticket/${lookupCode.trim().toUpperCase()}`;
    }
  };

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-gray-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 flex items-center justify-center text-white shadow-lg shadow-indigo-500/25 group-hover:scale-105 transition-transform">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <span className="text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-white via-indigo-100 to-indigo-300">
                EventPass
              </span>
              <span className="block text-[10px] text-indigo-400/80 font-mono font-medium -mt-1 tracking-wider uppercase">
                Internal System
              </span>
            </div>
          </Link>

          {/* Quick Ticket Lookup Search */}
          <form onSubmit={handleLookupSubmit} className="hidden md:flex items-center relative max-w-xs w-full">
            <input
              type="text"
              placeholder="Cari kode tiket (TKT-...)"
              value={lookupCode}
              onChange={(e) => setLookupCode(e.target.value)}
              className="w-full bg-gray-900/80 text-xs text-gray-200 pl-9 pr-8 py-2 rounded-lg border border-gray-700/60 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-500"
            />
            <Search className="w-4 h-4 text-gray-400 absolute left-2.5 top-2.5" />
            <button type="submit" className="hidden">Cari</button>
          </form>

          {/* Navigation Links */}
          <nav className="flex items-center gap-1 sm:gap-2">
            <Link
              href="/"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                pathname === '/'
                  ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/30'
                  : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span className="hidden sm:inline">Katalog Event</span>
            </Link>

            <Link
              href="/admin/checkin"
              className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-semibold transition-colors ${
                pathname === '/admin/checkin'
                  ? 'bg-emerald-600/20 text-emerald-400 border border-emerald-500/30'
                  : 'text-gray-300 hover:text-white hover:bg-gray-800/50'
              }`}
            >
              <QrCode className="w-4 h-4 text-emerald-400" />
              <span>Check-in Hari H</span>
            </Link>

            <Link
              href="/admin"
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
                pathname.startsWith('/admin') && pathname !== '/admin/checkin'
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md shadow-indigo-600/20'
                  : 'bg-gray-800/80 text-gray-200 hover:bg-gray-700 border border-gray-700/60'
              }`}
            >
              <LayoutDashboard className="w-4 h-4" />
              <span>Admin Dashboard</span>
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
}
