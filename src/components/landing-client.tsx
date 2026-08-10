'use client';

import Link from 'next/link';
import { Calendar, Clock, MapPin, ChevronDown, Users, Trophy, Gift, Star, PartyPopper, Flag } from 'lucide-react';
import { LOMBA_LIST, TIMELINE, FAQ_LIST } from '@/lib/constants';
import { formatDate } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import { Footer } from '@/components/footer';
import { Countdown } from '@/components/countdown';

interface LandingClientProps {
  settings: {
    eventName: string;
    eventDate: string;
    eventTime: string;
    location: string;
  } | null;
}

export function LandingClient({ settings }: LandingClientProps) {
  const targetDate = settings ? `${settings.eventDate}T${settings.eventTime}:00` : new Date().toISOString();

  return (
    <div className="flex flex-col min-h-screen font-sans bg-white text-zinc-900">
      {/* Hero Section */}
      <section className="relative w-full py-24 md:py-32 lg:py-48 bg-gradient-to-br from-red-600 via-red-500 to-white overflow-hidden">
        <div className="container mx-auto px-4 text-center relative z-10">
          <div className="inline-flex items-center justify-center p-2 mb-6 rounded-full bg-white/20 backdrop-blur-sm border border-white/30 text-white animate-fade-in">
            <Flag className="w-5 h-5 mr-2" />
            <span className="text-sm font-medium tracking-wider uppercase">Griya Airlangga</span>
          </div>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-white drop-shadow-lg mb-6 tracking-tight animate-slide-up">
            HUT RI KE-81
          </h1>
          <p className="text-xl md:text-2xl text-red-50 font-medium mb-10 max-w-2xl mx-auto drop-shadow animate-slide-up" style={{ animationDelay: '100ms' }}>
            {settings?.eventName || 'Semarak Kemerdekaan Bersama Warga Griya Airlangga'}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up" style={{ animationDelay: '200ms' }}>
            <Button asChild size="lg" className="bg-white text-red-600 hover:bg-zinc-100 font-bold text-lg px-8 py-6 rounded-full shadow-xl">
              <Link href="/register">Daftar Sekarang</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="text-white border-white hover:bg-white/10 font-bold text-lg px-8 py-6 rounded-full backdrop-blur-sm">
              <Link href="#info">Jadwal Acara</Link>
            </Button>
          </div>
        </div>
        
        {/* Decorative elements */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none opacity-40">
          <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] rounded-full bg-white blur-[100px]" />
          <div className="absolute top-[60%] -right-[10%] w-[50%] h-[50%] rounded-full bg-red-400 blur-[120px]" />
        </div>
      </section>

      {/* Countdown Section */}
      <section className="py-12 bg-white -mt-10 relative z-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-2xl p-6 md:p-10 border border-zinc-100">
            <h2 className="text-center text-xl font-bold text-zinc-400 mb-8 uppercase tracking-widest">Menuju Puncak Acara</h2>
            <Countdown targetDate={targetDate} />
          </div>
        </div>
      </section>

      {/* Event Info */}
      <section id="info" className="py-16 md:py-24 bg-zinc-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Informasi Acara</h2>
            <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white rounded-2xl overflow-hidden group">
              <CardContent className="p-8 flex flex-col items-center text-center h-full">
                <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Calendar className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-500 mb-2">Tanggal</h3>
                <p className="text-2xl font-bold text-zinc-900">
                  {settings?.eventDate ? formatDate(settings.eventDate) : 'Menunggu Info'}
                </p>
              </CardContent>
            </Card>
            
            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white rounded-2xl overflow-hidden group">
              <CardContent className="p-8 flex flex-col items-center text-center h-full">
                <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Clock className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-500 mb-2">Waktu</h3>
                <p className="text-2xl font-bold text-zinc-900">
                  {settings?.eventTime ? `${settings.eventTime} WIB - Selesai` : 'Menunggu Info'}
                </p>
              </CardContent>
            </Card>

            <Card className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white rounded-2xl overflow-hidden group">
              <CardContent className="p-8 flex flex-col items-center text-center h-full">
                <div className="w-16 h-16 rounded-full bg-red-100 text-red-600 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <MapPin className="w-8 h-8" />
                </div>
                <h3 className="text-lg font-semibold text-zinc-500 mb-2">Lokasi</h3>
                <p className="text-2xl font-bold text-zinc-900">
                  {settings?.location || 'Fasum Griya Airlangga'}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Lomba List */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Daftar Lomba</h2>
            <p className="text-zinc-500 max-w-2xl mx-auto">Berbagai perlombaan menarik yang bisa diikuti oleh seluruh warga.</p>
            <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full mt-6" />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            {LOMBA_LIST.map((lomba, idx) => (
              <Card key={idx} className="border-zinc-200 overflow-hidden hover:shadow-lg transition-all rounded-2xl group border-t-[6px]" style={{ borderTopColor: lomba.color }}>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-6">
                    <div className="p-3 rounded-xl" style={{ backgroundColor: `${lomba.color}20`, color: lomba.color }}>
                      <span className="text-2xl">{lomba.icon}</span>
                    </div>
                    <h3 className="text-xl font-bold">{lomba.category}</h3>
                  </div>
                  <ul className="space-y-3">
                    {lomba.items.map((item, i) => (
                      <li key={i} className="flex items-start gap-2">
                        <Trophy className="w-4 h-4 mt-1 flex-shrink-0" style={{ color: lomba.color }} />
                        <span className="text-zinc-700 text-sm">{item}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline Section */}
      <section className="py-16 md:py-24 bg-zinc-50">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Rangkaian Acara</h2>
            <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full" />
          </div>

          <div className="max-w-3xl mx-auto relative">
            <div className="absolute left-[27px] md:left-1/2 top-0 bottom-0 w-0.5 bg-zinc-200 -translate-x-1/2" />
            
            <div className="space-y-12">
              {TIMELINE.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <div key={idx} className={`relative flex flex-col md:flex-row gap-8 items-start md:items-center ${isEven ? 'md:flex-row-reverse' : ''}`}>
                    <div className="md:w-1/2 flex justify-start md:justify-end md:px-8 w-full pl-16 md:pl-0">
                      <div className={`text-left ${isEven ? 'md:text-left' : 'md:text-right'}`}>
                        <span className="inline-block py-1 px-3 rounded-full bg-red-100 text-red-700 font-bold text-sm mb-2">{item.time}</span>
                        <h3 className="text-xl font-bold text-zinc-900">{item.title}</h3>
                        <p className="text-zinc-500 mt-2">{item.description}</p>
                      </div>
                    </div>
                    
                    <div className="absolute left-0 md:left-1/2 w-14 h-14 bg-white rounded-full border-4 border-red-100 flex items-center justify-center -translate-x-1/2 shadow-md z-10">
                      <span className="text-2xl">{item.icon}</span>
                    </div>
                    
                    <div className="md:w-1/2 w-full" />
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-zinc-900 mb-4">Tanya Jawab</h2>
            <div className="w-24 h-1.5 bg-red-600 mx-auto rounded-full" />
          </div>

          <div className="max-w-3xl mx-auto">
            <Accordion type="single" collapsible className="w-full">
              {FAQ_LIST.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border-b border-zinc-200 py-2">
                  <AccordionTrigger className="text-left font-semibold text-lg hover:text-red-600 hover:no-underline">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-zinc-600 text-base leading-relaxed">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-red-600 text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-black mb-6">Tunggu Apa Lagi?</h2>
          <p className="text-xl text-red-100 mb-10 max-w-2xl mx-auto">
            Daftarkan keluarga Anda sekarang dan meriahkan peringatan HUT RI ke-81 di Griya Airlangga!
          </p>
          <Button asChild size="lg" className="bg-white text-red-600 hover:bg-zinc-100 font-bold text-xl px-10 py-7 rounded-full shadow-2xl">
            <Link href="/register">Daftar Sekarang</Link>
          </Button>
        </div>
      </section>

      <Footer />
    </div>
  );
}
