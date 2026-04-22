"use client";

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { GYM_ID } from '@/lib/constants';

export default function ScannerPage() {
  const [scanResult, setScanResult] = useState<any>(null);
  const [isScanning, setIsScanning] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let scanner: Html5QrcodeScanner | null = null;

    if (isScanning && !scanResult) {
      scanner = new Html5QrcodeScanner(
        "reader",
        { fps: 10, qrbox: { width: 250, height: 250 } },
        /* verbose= */ false
      );

      scanner.render(async (decodedText) => {
        try {
          const res = await fetch(`/api/gym/${GYM_ID}/checkin`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ qrCode: decodedText })
          });
          const data = await res.json();
          if (res.ok) {
            setScanResult(data.member);
            setIsScanning(false);
          } else {
            setError(data.error);
          }
        } catch (err) {
          setError("Connection failed");
        }
      }, (err) => {
        // Quietly handle scan errors
      });
    }

    return () => {
      if (scanner) {
        scanner.clear().catch(e => console.error("Failed to clear scanner", e));
      }
    };
  }, [isScanning, scanResult]);

  return (
    <div className="max-w-xl mx-auto space-y-8">
      <div className="text-center">
        <h3 className="text-2xl font-bold">Kontrol Pintu Masuk</h3>
        <p className="text-gray-500 mt-2">Pindai kode QR anggota untuk verifikasi langganan dan log kehadiran.</p>
      </div>

      <div className="relative aspect-square max-w-sm mx-auto bg-[#111] rounded-3xl border-4 border-[#222] overflow-hidden neon-border">
        {isScanning && !scanResult && (
          <>
            <div id="reader" className="w-full h-full overflow-hidden"></div>
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
              <div className="w-64 h-64 border-2 border-neon-green relative">
                <motion.div 
                  className="absolute top-0 left-0 w-full h-[2px] bg-neon-green"
                  animate={{ top: ['0%', '100%', '0%'] }}
                  transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                />
              </div>
            </div>
          </>
        )}

        {scanResult && (
          <div className="absolute inset-0 bg-neon-green flex flex-col items-center justify-center text-black p-8 text-center">
            <motion.div 
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="w-20 h-20 bg-black/10 rounded-full flex items-center justify-center mb-6"
            >
              <div className="w-12 h-12 border-4 border-black border-t-transparent rounded-full animate-spin" />
            </motion.div>
            <h4 className="text-3xl font-black uppercase tracking-tighter mb-2">Akses Diterima</h4>
            <p className="font-bold text-lg mb-6">{scanResult.name}</p>
            <button 
              onClick={() => {
                setScanResult(null);
                setIsScanning(true);
                setError(null);
              }}
              className="bg-black text-white px-8 py-3 rounded-xl font-bold hover:bg-[#222] transition-colors"
            >
              Anggota Berikutnya
            </button>
          </div>
        )}

        {error && (
          <div className="absolute inset-0 bg-red-500 flex flex-col items-center justify-center text-white p-8 text-center">
            <h4 className="text-3xl font-black uppercase tracking-tighter mb-2">Akses Ditolak</h4>
            <p className="font-bold mb-6">{error === "Membership expired" ? "Keanggotaan Berakhir" : "QR Tidak Valid"}</p>
            <button 
              onClick={() => setError(null)}
              className="bg-white text-red-500 px-8 py-3 rounded-xl font-bold hover:bg-gray-100 transition-colors"
            >
              Coba Lagi
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

