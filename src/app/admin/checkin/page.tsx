"use client";

import { useState, useEffect, useCallback } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Search, QrCode, CheckCircle2, AlertCircle, User, Home, Clock, Loader2 } from "lucide-react";
import { toast } from "sonner";
import { searchParticipantForCheckin, checkinParticipant } from "@/actions/admin";
import { QrScanner } from "@/components/qr-scanner";

export default function CheckinPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [searchResults, setSearchResults] = useState<any[]>([]);
  const [isSearching, setIsSearching] = useState(false);
  const [selectedParticipant, setSelectedParticipant] = useState<any>(null);
  const [isCheckingIn, setIsCheckingIn] = useState(false);
  const [activeTab, setActiveTab] = useState("search");

  useEffect(() => {
    const delayDebounceFn = setTimeout(async () => {
      if (searchQuery.length >= 2) {
        setIsSearching(true);
        try {
          const results = await searchParticipantForCheckin(searchQuery);
          setSearchResults(results);
        } catch (error) {
          toast.error("Gagal mencari peserta");
        } finally {
          setIsSearching(false);
        }
      } else {
        setSearchResults([]);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchQuery]);

  const handleCheckin = async (registrationNumber: string) => {
    setIsCheckingIn(true);
    try {
      const result = await checkinParticipant(registrationNumber);
      if (result.success) {
        toast.success("Berhasil check-in");
        if (selectedParticipant) {
          setSelectedParticipant({ ...selectedParticipant, checkedIn: true, checkInTime: new Date() });
        }
        // Update list if in search view
        setSearchResults((prev) =>
          prev.map((p) =>
            p.registrationNumber === registrationNumber
              ? { ...p, checkedIn: true, checkInTime: new Date() }
              : p
          )
        );
      } else {
        toast.error(result.error || "Gagal check-in");
      }
    } catch (error: any) {
      toast.error(error.message || "Terjadi kesalahan saat check-in");
    } finally {
      setIsCheckingIn(false);
    }
  };

  const onScanQr = useCallback(async (decodedText: string) => {
    // Basic format validation if needed
    const registrationNumber = decodedText.trim();
    if (registrationNumber) {
      try {
        const results = await searchParticipantForCheckin(registrationNumber);
        const match = results.find((p: any) => p.registrationNumber === registrationNumber);
        if (match) {
          setSelectedParticipant(match);
          if (!match.checkedIn) {
             handleCheckin(registrationNumber);
          } else {
            toast.info("Peserta sudah check-in sebelumnya");
          }
        } else {
          toast.error("QR Code tidak valid atau peserta tidak ditemukan");
        }
      } catch (err) {
        toast.error("Terjadi kesalahan saat memproses QR code");
      }
    }
  }, []);

  return (
    <div className="container max-w-4xl py-8">
      <h1 className="text-3xl font-bold text-red-600 mb-6">Check-in Kehadiran</h1>
      
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-2 mb-6">
          <TabsTrigger value="search" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
            <Search className="w-4 h-4 mr-2" /> Cari Manual
          </TabsTrigger>
          <TabsTrigger value="scan" className="data-[state=active]:bg-red-600 data-[state=active]:text-white">
            <QrCode className="w-4 h-4 mr-2" /> Scan QR
          </TabsTrigger>
        </TabsList>

        <TabsContent value="search" className="space-y-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500 w-5 h-5" />
            <Input
              placeholder="Cari nama atau No. Registrasi (contoh: GA-001)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-lg"
            />
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <h3 className="font-semibold text-gray-700 flex items-center">
                Hasil Pencarian
                {isSearching && <Loader2 className="w-4 h-4 ml-2 animate-spin text-red-600" />}
              </h3>
              
              {searchResults.length === 0 && searchQuery.length >= 2 && !isSearching && (
                <div className="text-center p-8 text-gray-500 border rounded-lg bg-gray-50">
                  Tidak ada peserta yang cocok
                </div>
              )}

              <div className="space-y-3 max-h-[500px] overflow-y-auto pr-2">
                {searchResults.map((p) => (
                  <Card 
                    key={p.id} 
                    className={`p-4 cursor-pointer hover:border-red-300 transition-colors ${selectedParticipant?.id === p.id ? 'border-red-500 bg-red-50' : ''}`}
                    onClick={() => setSelectedParticipant(p)}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <div className="font-semibold text-lg">{p.name}</div>
                      <Badge variant="outline" className="text-xs bg-white">{p.registrationNumber}</Badge>
                    </div>
                    <div className="flex items-center text-sm text-gray-600 mb-2">
                      <Home className="w-3 h-3 mr-1" /> Blok {p.household?.houseNumber}
                    </div>
                    <div className="flex justify-between items-center mt-3">
                      <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-200 border-none">{p.category}</Badge>
                      {p.checkedIn ? (
                        <Badge className="bg-green-100 text-green-800 hover:bg-green-200 border-none">
                          <CheckCircle2 className="w-3 h-3 mr-1" /> Hadir
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-gray-500 bg-white">Belum Check-in</Badge>
                      )}
                    </div>
                  </Card>
                ))}
              </div>
            </div>

            <div>
              {selectedParticipant ? (
                <Card className="p-6 sticky top-6">
                  <h3 className="font-semibold text-gray-700 mb-4 border-b pb-2">Detail Peserta</h3>
                  <div className="space-y-4">
                    <div className="flex justify-center mb-4">
                      <div className="w-24 h-24 bg-red-100 rounded-full flex items-center justify-center">
                        <User className="w-12 h-12 text-red-600" />
                      </div>
                    </div>
                    
                    <div className="text-center">
                      <h2 className="text-2xl font-bold">{selectedParticipant.name}</h2>
                      <p className="text-gray-500 text-lg">{selectedParticipant.registrationNumber}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mt-6">
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <span className="text-xs text-gray-500 block">Kategori</span>
                        <span className="font-medium">{selectedParticipant.category}</span>
                      </div>
                      <div className="bg-gray-50 p-3 rounded-lg">
                        <span className="text-xs text-gray-500 block">Nomor Rumah</span>
                        <span className="font-medium">Blok {selectedParticipant.household?.houseNumber}</span>
                      </div>
                    </div>

                    <div className="mt-8 pt-4 border-t">
                      {selectedParticipant.checkedIn ? (
                        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex flex-col items-center justify-center text-green-800">
                          <CheckCircle2 className="w-8 h-8 mb-2" />
                          <span className="font-bold text-lg">Sudah Check-in</span>
                          <span className="text-sm mt-1 flex items-center opacity-80">
                            <Clock className="w-3 h-3 mr-1" />
                            {new Date(selectedParticipant.checkInTime).toLocaleString('id-ID')}
                          </span>
                        </div>
                      ) : (
                        <Button 
                          className="w-full h-14 text-lg bg-green-600 hover:bg-green-700" 
                          onClick={() => handleCheckin(selectedParticipant.registrationNumber)}
                          disabled={isCheckingIn}
                        >
                          {isCheckingIn ? (
                            <><Loader2 className="w-5 h-5 mr-2 animate-spin" /> Memproses...</>
                          ) : (
                            <><CheckCircle2 className="w-5 h-5 mr-2" /> Konfirmasi Hadir</>
                          )}
                        </Button>
                      )}
                    </div>
                  </div>
                </Card>
              ) : (
                <div className="h-full flex flex-col items-center justify-center text-gray-400 p-8 border-2 border-dashed rounded-lg bg-gray-50">
                  <User className="w-12 h-12 mb-4 text-gray-300" />
                  <p>Pilih peserta dari daftar untuk melihat detail</p>
                </div>
              )}
            </div>
          </div>
        </TabsContent>

        <TabsContent value="scan">
          <Card className="p-6">
            <div className="text-center mb-6">
              <h2 className="text-xl font-bold mb-2">Scan QR Code Peserta</h2>
              <p className="text-gray-500">Arahkan kamera ke QR Code pada ID Card peserta</p>
            </div>
            
            <div className="flex justify-center mb-8">
               <QrScanner onScan={onScanQr} active={activeTab === "scan"} />
            </div>

            {selectedParticipant && (
              <div className="mt-8 pt-6 border-t max-w-md mx-auto">
                <h3 className="font-semibold text-center mb-4">Hasil Scan</h3>
                <div className="bg-gray-50 p-4 rounded-lg flex items-center justify-between">
                  <div>
                    <div className="font-bold">{selectedParticipant.name}</div>
                    <div className="text-sm text-gray-500">{selectedParticipant.registrationNumber}</div>
                  </div>
                  {selectedParticipant.checkedIn ? (
                    <Badge className="bg-green-100 text-green-800">
                       Hadir
                    </Badge>
                  ) : (
                     <Badge variant="outline" className="text-orange-500 border-orange-500">
                       Belum Hadir
                    </Badge>
                  )}
                </div>
              </div>
            )}
          </Card>
        </TabsContent>
      </Tabs>
      <div className="mt-12 text-center text-sm text-gray-400 pb-8">
          Sistem Registrasi HUT RI 81 © 2026. <a href="https://zandev.id" className="hover:text-red-500 transition-colors">Powered by Zandev</a>
      </div>
    </div>
  );
}
