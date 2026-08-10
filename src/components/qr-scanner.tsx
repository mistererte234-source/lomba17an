"use client";

import { useEffect, useRef, useState } from 'react';

interface QrScannerProps {
  onScan: (result: string) => void;
  active: boolean;
}

export function QrScanner({ onScan, active }: QrScannerProps) {
  const scannerRef = useRef<HTMLDivElement>(null);
  const html5QrCodeRef = useRef<any>(null);

  useEffect(() => {
    if (!active || !scannerRef.current) return;

    let scanner: any = null;
    
    const startScanner = async () => {
      const { Html5Qrcode } = await import('html5-qrcode');
      scanner = new Html5Qrcode('qr-reader');
      html5QrCodeRef.current = scanner;
      
      try {
        await scanner.start(
          { facingMode: 'environment' },
          { fps: 10, qrbox: { width: 250, height: 250 } },
          (decodedText: string) => {
            onScan(decodedText);
            // Optionally don't stop immediately if you want continuous scanning
            // but for checkin, stopping or debouncing is usually good.
            // scanner.stop().catch(console.error);
          },
          () => {} // ignore errors during scanning
        );
      } catch (err) {
        console.error('Scanner error:', err);
      }
    };

    startScanner();

    return () => {
      if (scanner) {
        scanner.stop().catch(console.error);
      }
    };
  }, [active, onScan]);

  return (
    <div className="w-full max-w-sm mx-auto">
      <div id="qr-reader" ref={scannerRef} className="rounded-lg overflow-hidden border-2 border-dashed border-red-300" />
    </div>
  );
}
