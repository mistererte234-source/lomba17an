'use client';

import Link from 'next/link';
import Image from 'next/image';
import { CheckCircle2, Download, Printer, ArrowLeft, QrCode } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import { Footer } from '@/components/footer';

interface Participant {
  id: string;
  name: string;
  age: number;
  gender: string;
  category: string;
  registrationNumber: string;
  qrCode: string;
}

interface Household {
  id: string;
  houseNumber: string;
  headName: string;
  phone: string;
  participants: Participant[];
}

interface SuccessClientProps {
  household: Household;
}

export function SuccessClient({ household }: SuccessClientProps) {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = (qrCode: string, name: string, regNum: string) => {
    // Simple download of the data URL
    const link = document.createElement('a');
    link.href = qrCode;
    link.download = `QR-${regNum}-${name.replace(/\\s+/g, '-')}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col print:bg-white">
      <div className="flex-1 container mx-auto px-4 py-12 max-w-4xl">
        <div className="text-center mb-10 print:hidden">
          <div className="inline-flex items-center justify-center w-24 h-24 bg-green-100 rounded-full mb-6">
            <CheckCircle2 className="w-12 h-12 text-green-600" />
          </div>
          <h1 className="text-4xl font-black text-zinc-900 mb-4">Registrasi Berhasil!</h1>
          <p className="text-lg text-zinc-600 max-w-xl mx-auto">
            Terima kasih telah mendaftar. Silakan tunjukkan QR code di bawah ini saat registrasi ulang pada hari acara.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 mt-8">
            <Button onClick={handlePrint} variant="outline" className="font-semibold">
              <Printer className="w-4 h-4 mr-2" />
              Cetak Halaman
            </Button>
            <Button asChild variant="ghost" className="font-semibold text-zinc-500">
              <Link href="/">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Kembali ke Beranda
              </Link>
            </Button>
          </div>
        </div>

        {/* Print Header - Only visible on print */}
        <div className="hidden print:block text-center mb-8 border-b-2 border-zinc-200 pb-4">
          <h1 className="text-3xl font-black uppercase tracking-wider mb-2">Tiket Lomba HUT RI 81</h1>
          <p className="text-lg font-medium">Griya Airlangga - {household.houseNumber} ({household.headName})</p>
        </div>

        <div className="space-y-6">
          {household.participants.map((participant) => (
            <Card key={participant.id} className="overflow-hidden border-zinc-200 print:shadow-none print:border-2 print:break-inside-avoid">
              <CardContent className="p-0">
                <div className="flex flex-col md:flex-row">
                  {/* Info side */}
                  <div className="flex-1 p-6 md:p-8 flex flex-col justify-center bg-white">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="outline" className="border-red-200 text-red-700 bg-red-50 text-sm font-bold uppercase">
                        {participant.category}
                      </Badge>
                      <span className="text-sm font-medium text-zinc-400">
                        {participant.gender === 'L' ? 'Laki-laki' : 'Perempuan'}, {participant.age} Tahun
                      </span>
                    </div>
                    <h2 className="text-2xl font-bold text-zinc-900 mb-1">{participant.name}</h2>
                    <p className="text-zinc-500 font-medium font-mono bg-zinc-100 self-start px-2 py-1 rounded">
                      {participant.registrationNumber}
                    </p>
                    
                    <div className="mt-6 pt-6 border-t border-dashed border-zinc-200">
                      <p className="text-sm text-zinc-500">
                        Keluarga <strong className="text-zinc-700">{household.headName}</strong> (Blok {household.houseNumber})
                      </p>
                    </div>
                  </div>
                  
                  {/* QR side */}
                  <div className="bg-zinc-50 p-6 md:p-8 flex flex-col items-center justify-center border-t md:border-t-0 md:border-l border-zinc-200 min-w-[280px]">
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-zinc-100 mb-4">
                      {participant.qrCode ? (
                        <Image 
                          src={participant.qrCode} 
                          alt={`QR Code ${participant.registrationNumber}`} 
                          width={150} 
                          height={150}
                          className="w-full max-w-[150px] aspect-square"
                        />
                      ) : (
                        <div className="w-[150px] h-[150px] bg-zinc-100 flex items-center justify-center rounded-lg">
                          <QrCode className="w-10 h-10 text-zinc-300" />
                        </div>
                      )}
                    </div>
                    <p className="text-xs text-center text-zinc-500 mb-4 max-w-[200px] print:hidden">
                      Tunjukkan QR code ini kepada panitia saat registrasi ulang
                    </p>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="w-full print:hidden font-medium"
                      onClick={() => handleDownload(participant.qrCode, participant.name, participant.registrationNumber)}
                      disabled={!participant.qrCode}
                    >
                      <Download className="w-4 h-4 mr-2" />
                      Simpan QR
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
      <div className="print:hidden">
        <Footer />
      </div>
    </div>
  );
}
