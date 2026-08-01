'use client';

import { useEffect, useRef, useState } from 'react';
import { Html5QrcodeScanner, Html5Qrcode } from 'html5-qrcode';
import { Camera, RefreshCw, Keyboard, Volume2, VolumeX, AlertCircle } from 'lucide-react';

export default function QRScanner({ onScanSuccess }) {
  const [useCamera, setUseCamera] = useState(true);
  const [manualCode, setManualCode] = useState('');
  const [scannerError, setScannerError] = useState('');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const scannerRef = useRef(null);

  // Play audio chime tone using Web Audio API
  const playBeepSound = (type = 'success') => {
    if (!soundEnabled) return;
    try {
      const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();

      osc.type = 'sine';
      if (type === 'success') {
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.1); // A5
      } else {
        osc.frequency.setValueAtTime(220, audioCtx.currentTime); // A3
        osc.frequency.setValueAtTime(164.81, audioCtx.currentTime + 0.1); // E3
      }

      gain.gain.setValueAtTime(0.2, audioCtx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);

      osc.connect(gain);
      gain.connect(audioCtx.destination);

      osc.start();
      osc.stop(audioCtx.currentTime + 0.25);
    } catch (e) {
      console.log('Audio playback error:', e);
    }
  };

  useEffect(() => {
    if (!useCamera) return;

    let html5QrcodeScanner = null;

    try {
      html5QrcodeScanner = new Html5QrcodeScanner(
        'reader',
        {
          fps: 10,
          qrbox: { width: 250, height: 250 },
          aspectRatio: 1.0,
          showTorchButtonIfSupported: true
        },
        /* verbose= */ false
      );

      html5QrcodeScanner.render(
        (decodedText) => {
          playBeepSound('success');
          onScanSuccess(decodedText, () => playBeepSound('error'));
        },
        (errorMessage) => {
          // Ignore scanning frame errors
        }
      );
    } catch (err) {
      setScannerError('Kamera tidak dapat diakses. Pastikan izin kamera telah disetujui.');
    }

    return () => {
      if (html5QrcodeScanner) {
        html5QrcodeScanner.clear().catch(error => {
          console.error("Failed to clear html5QrcodeScanner", error);
        });
      }
    };
  }, [useCamera]);

  const handleManualSubmit = (e) => {
    e.preventDefault();
    if (!manualCode.trim()) return;
    onScanSuccess(manualCode.trim(), () => playBeepSound('error'));
    setManualCode('');
  };

  return (
    <div className="w-full max-w-lg mx-auto">
      {/* Top Toggle Switch */}
      <div className="flex items-center justify-between mb-4 bg-gray-900/90 p-1.5 rounded-xl border border-gray-800">
        <div className="flex gap-1">
          <button
            onClick={() => setUseCamera(true)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              useCamera
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Camera className="w-4 h-4" />
            Pindai Kamera
          </button>

          <button
            onClick={() => setUseCamera(false)}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold transition-all ${
              !useCamera
                ? 'bg-indigo-600 text-white shadow-md'
                : 'text-gray-400 hover:text-gray-200'
            }`}
          >
            <Keyboard className="w-4 h-4" />
            Input Manual
          </button>
        </div>

        {/* Sound Toggle */}
        <button
          onClick={() => setSoundEnabled(!soundEnabled)}
          className={`p-2 rounded-lg text-xs border transition-colors ${
            soundEnabled
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
              : 'bg-gray-800 text-gray-400 border-gray-700'
          }`}
          title={soundEnabled ? 'Suara scanner Aktif' : 'Suara scanner Matikan'}
        >
          {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
        </button>
      </div>

      {/* Camera Container */}
      {useCamera ? (
        <div className="glass-panel p-4 rounded-2xl border border-gray-800 relative">
          <div id="reader" className="w-full rounded-xl overflow-hidden text-white" />
          {scannerError && (
            <div className="mt-3 p-3 bg-red-500/20 border border-red-500/30 rounded-xl text-red-300 text-xs flex items-center gap-2">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{scannerError}</span>
            </div>
          )}
          <p className="text-[11px] text-gray-400 text-center mt-3">
            Arahkan kamera HP / Scanner ke QR Code yang tertera pada E-Tiket visitor.
          </p>
        </div>
      ) : (
        /* Manual Code Entry */
        <div className="glass-panel p-6 rounded-2xl border border-gray-800">
          <form onSubmit={handleManualSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-gray-300 mb-2">
                Masukkan Kode Tiket Visitor
              </label>
              <input
                type="text"
                placeholder="Contoh: TKT-2026-AI881"
                value={manualCode}
                onChange={(e) => setManualCode(e.target.value.toUpperCase())}
                className="w-full bg-gray-900 text-base font-mono tracking-widest text-indigo-300 px-4 py-3 rounded-xl border border-gray-700 focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 placeholder-gray-600"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 px-4 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-emerald-600/20 active:scale-98 transition-all"
            >
              Verifikasi & Check-In Sekarang
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
