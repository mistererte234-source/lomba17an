"use client";

import { useState, useEffect } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Separator } from "@/components/ui/separator";
import { Gift, Plus, Trash2, Trophy, Sparkles, Loader2, PartyPopper, RotateCcw } from "lucide-react";
import { toast } from "sonner";
import { getPrizes, addPrize, removePrize, drawWinner } from "@/actions/doorprize";
import { SlotMachine } from "@/components/slot-machine";

export default function DoorprizePage() {
  const [prizes, setPrizes] = useState<any[]>([]);
  const [newPrizeName, setNewPrizeName] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  
  const [showAnimation, setShowAnimation] = useState(false);
  const [currentDrawPrize, setCurrentDrawPrize] = useState<any>(null);
  const [drawResult, setDrawResult] = useState<any>(null);
  const [eligibleNames, setEligibleNames] = useState<string[]>([]);
  
  useEffect(() => {
    fetchPrizes();
  }, []);

  const fetchPrizes = async () => {
    setIsLoading(true);
    try {
      const data = await getPrizes();
      setPrizes(data);
      // Dummy names for animation if we don't have eligible participants list
      setEligibleNames(["Mengacak...", "Tunggu sebentar...", "Semoga beruntung!"]);
    } catch (error) {
      toast.error("Gagal memuat data doorprize");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddPrize = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPrizeName.trim()) return;
    
    setIsAdding(true);
    try {
      const result = await addPrize(newPrizeName);
      if (result.success) {
        toast.success("Hadiah berhasil ditambahkan");
        setNewPrizeName("");
        fetchPrizes();
      } else {
        toast.error(result.error || "Gagal");
      }
    } catch (error) {
      toast.error("Gagal menambah hadiah");
    } finally {
      setIsAdding(false);
    }
  };

  const handleDeletePrize = async (id: string) => {
    if (!confirm("Yakin ingin menghapus hadiah ini?")) return;
    try {
      await removePrize(id);
      toast.success("Hadiah dihapus");
      fetchPrizes();
    } catch (error) {
      toast.error("Gagal menghapus hadiah");
    }
  };

  const handleDrawWinner = async (prize: any) => {
    if (eligibleNames.length === 0) {
      toast.error("Tidak ada peserta yang memenuhi syarat (Hadir & Belum menang)");
      return;
    }
    
    setCurrentDrawPrize(prize);
    
    try {
      // call server action to determine winner securely
      const result = await drawWinner(prize.id);
      if (result.success) {
        setDrawResult(result.winner);
        setShowAnimation(true);
      } else {
        toast.error(result.error || "Gagal");
      }
    } catch (error) {
      toast.error("Gagal mengundi pemenang");
    }
  };

  const handleAnimationComplete = () => {
     // Animation done, let it stay open to show celebration
     fetchPrizes(); // Refresh list to show winner
  };

  const closeDrawModal = () => {
    setShowAnimation(false);
    setCurrentDrawPrize(null);
    setDrawResult(null);
  };

  const prizesWithWinners = prizes.filter(p => p.winnerId);
  const prizesWithoutWinners = prizes.filter(p => !p.winnerId);

  return (
    <div className="container max-w-5xl py-8">
      <div className="flex items-center gap-3 mb-8">
        <Gift className="w-8 h-8 text-red-600" />
        <h1 className="text-3xl font-bold text-red-600">Undian Doorprize</h1>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        <div className="md:col-span-1 space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-lg mb-4 flex items-center">
              <Plus className="w-5 h-5 mr-2 text-red-500" />
              Tambah Hadiah
            </h3>
            <form onSubmit={handleAddPrize} className="space-y-4">
              <div>
                <Input 
                  placeholder="Nama Hadiah (contoh: Sepeda Gunung)" 
                  value={newPrizeName}
                  onChange={(e) => setNewPrizeName(e.target.value)}
                />
              </div>
              <Button type="submit" className="w-full bg-red-600 hover:bg-red-700" disabled={isAdding || !newPrizeName.trim()}>
                {isAdding ? <Loader2 className="w-4 h-4 mr-2 animate-spin" /> : <Plus className="w-4 h-4 mr-2" />}
                Tambah
              </Button>
            </form>
          </Card>
          
          <Card className="p-6">
             <h3 className="font-semibold text-lg mb-4 text-center">Statistik Doorprize</h3>
             <div className="grid grid-cols-2 gap-4 text-center">
                <div className="bg-gray-50 p-3 rounded-lg border">
                  <div className="text-3xl font-bold text-red-600">{prizesWithoutWinners.length}</div>
                  <div className="text-xs text-gray-500 uppercase mt-1">Sisa Hadiah</div>
                </div>
                <div className="bg-green-50 p-3 rounded-lg border border-green-100">
                  <div className="text-3xl font-bold text-green-600">{prizesWithWinners.length}</div>
                  <div className="text-xs text-green-600 uppercase mt-1">Sudah Diundi</div>
                </div>
             </div>
             <div className="mt-4 text-center bg-blue-50 p-3 rounded-lg border border-blue-100">
                  <div className="text-2xl font-bold text-blue-600">{eligibleNames.length}</div>
                  <div className="text-xs text-blue-600 uppercase mt-1">Peserta Memenuhi Syarat</div>
             </div>
          </Card>
        </div>

        <div className="md:col-span-2 space-y-8">
          <Card className="p-6">
            <h3 className="font-semibold text-xl mb-4 flex items-center border-b pb-3">
              <Sparkles className="w-5 h-5 mr-2 text-yellow-500" />
              Daftar Hadiah Belum Diundi
            </h3>
            
            {isLoading ? (
              <div className="flex justify-center p-8"><Loader2 className="w-8 h-8 animate-spin text-red-500" /></div>
            ) : prizesWithoutWinners.length === 0 ? (
              <div className="text-center p-8 text-gray-500 bg-gray-50 rounded-lg">
                Semua hadiah sudah diundi atau belum ada hadiah yang ditambahkan.
              </div>
            ) : (
              <div className="space-y-3">
                {prizesWithoutWinners.map(prize => (
                  <div key={prize.id} className="flex items-center justify-between p-4 border rounded-lg hover:border-red-200 transition-colors bg-white">
                    <div className="flex items-center gap-3">
                       <Gift className="w-5 h-5 text-gray-400" />
                       <span className="font-medium text-lg">{prize.name}</span>
                    </div>
                    <div className="flex items-center gap-2">
                       <Button size="sm" variant="outline" className="text-red-600 border-red-200 hover:bg-red-50" onClick={() => handleDrawWinner(prize)}>
                         <PartyPopper className="w-4 h-4 mr-2" /> Acak Pemenang
                       </Button>
                       <Button size="icon" variant="ghost" className="text-gray-400 hover:text-red-600" onClick={() => handleDeletePrize(prize.id)}>
                         <Trash2 className="w-4 h-4" />
                       </Button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>

          <Card className="p-6">
            <h3 className="font-semibold text-xl mb-4 flex items-center border-b pb-3">
              <Trophy className="w-5 h-5 mr-2 text-yellow-500" />
              History Pemenang
            </h3>
            
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Waktu</TableHead>
                    <TableHead>Hadiah</TableHead>
                    <TableHead>Pemenang</TableHead>
                    <TableHead>Blok/Rumah</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {prizesWithWinners.length === 0 ? (
                    <TableRow>
                      <TableCell colSpan={4} className="text-center py-6 text-gray-500">
                        Belum ada pemenang
                      </TableCell>
                    </TableRow>
                  ) : (
                    prizesWithWinners.map(prize => (
                      <TableRow key={prize.id}>
                        <TableCell className="text-sm text-gray-500">
                          {prize.drawTime ? new Date(prize.drawTime).toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }) : '-'}
                        </TableCell>
                        <TableCell className="font-medium">{prize.name}</TableCell>
                        <TableCell>
                          <Badge className="bg-green-100 text-green-800 border-none hover:bg-green-200">
                            {prize.winner?.name}
                          </Badge>
                        </TableCell>
                        <TableCell>Blok {prize.winner?.household?.houseNumber}</TableCell>
                      </TableRow>
                    ))
                  )}
                </TableBody>
              </Table>
            </div>
          </Card>
        </div>
      </div>

      <Dialog open={showAnimation} onOpenChange={(open) => !open && closeDrawModal()}>
        <DialogContent className="sm:max-w-md md:max-w-lg p-0 bg-transparent border-none shadow-none">
           {showAnimation && currentDrawPrize && drawResult && (
              <SlotMachine 
                names={eligibleNames.length > 0 ? eligibleNames : ["Tidak ada data"]} 
                winner={drawResult.name} 
                prizeName={currentDrawPrize.name}
                winnerDetails={`Blok ${drawResult.household?.houseNumber}`}
                onComplete={handleAnimationComplete}
                onClose={closeDrawModal}
              />
           )}
        </DialogContent>
      </Dialog>
      <div className="mt-12 text-center text-sm text-gray-400 pb-8">
          Sistem Registrasi HUT RI 81 © 2026. <a href="https://zandev.id" className="hover:text-red-500 transition-colors">Powered by Zandev</a>
      </div>
    </div>
  );
}
