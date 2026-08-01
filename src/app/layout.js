import './globals.css';
import Navbar from '@/components/Navbar';

export const metadata = {
  title: 'Sistem Registrasi Event & Database Visitor',
  description: 'Platform manajemen event internal untuk mengumpulkan dan mengelola database visitor leads melalui e-tiket gratis.',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body className="bg-[#0b0f17] text-gray-100 min-h-screen flex flex-col font-sans antialiased selection:bg-indigo-500 selection:text-white">
        <Navbar />
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8">
          {children}
        </main>
        <footer className="border-t border-gray-800/80 bg-gray-950/80 text-gray-500 text-xs py-8 mt-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <span className="font-bold text-gray-300">Sistem Registrasi Event & Visitor Database</span>
              <span className="text-gray-600">|</span>
              <span>Internal Company Asset v1.0 (MVP)</span>
            </div>
            <p className="text-gray-500">
              © {new Date().getFullYear()} Company Lead Generation System. All rights reserved.
            </p>
          </div>
        </footer>
      </body>
    </html>
  );
}
