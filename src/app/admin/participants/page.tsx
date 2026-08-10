"use client";

import { useState, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { toast } from "sonner";
import { Search, Pencil, Trash2, CheckCircle2, Filter, Loader2, Info } from "lucide-react";

import { getParticipants, deleteParticipant, updateParticipant, checkinParticipant } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { cn } from "@/lib/utils";

export default function ParticipantsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);
  const [category, setCategory] = useState("All");
  
  const [participants, setParticipants] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [page, setPage] = useState(1);
  const itemsPerPage = 20;
  
  const [editData, setEditData] = useState<any>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const fetchParticipants = async () => {
    setIsLoading(true);
    try {
      const catParam = category === "All" ? "" : category;
      const data = await getParticipants(debouncedSearch, catParam);
      setParticipants(data || []);
      setPage(1); // Reset page on new search
    } catch (error) {
      toast.error("Gagal memuat data Peserta");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchParticipants();
  }, [debouncedSearch, category]);

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editData) return;
    
    setIsActionLoading(true);
    try {
      const result = await updateParticipant(editData.id, {
        name: editData.name,
        age: Number(editData.age),
        gender: editData.gender,
      });
      if (result.success) {
        toast.success("Data Peserta berhasil diperbarui");
        setIsEditDialogOpen(false);
        fetchParticipants();
      } else {
        toast.error("Gagal memperbarui data");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;
    
    setIsActionLoading(true);
    try {
      const result = await deleteParticipant(deleteId);
      if (result.success) {
        toast.success("Data Peserta berhasil dihapus");
        setIsDeleteDialogOpen(false);
        fetchParticipants();
        toast.error("Gagal menghapus data");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    } finally {
      setIsActionLoading(false);
    }
  };

  const handleCheckin = async (regNumber: string) => {
    try {
      const result = await checkinParticipant(regNumber);
      if (result.success) {
        toast.success(`Berhasil check-in untuk registrasi: ${regNumber}`);
        fetchParticipants();
      } else {
        toast.error(result.error || "Gagal melakukan check-in");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    }
  };

  // Pagination logic
  const totalPages = Math.ceil(participants.length / itemsPerPage);
  const currentParticipants = participants.slice(
    (page - 1) * itemsPerPage,
    page * itemsPerPage
  );

  const getCategoryBadgeVariant = (cat: string) => {
    switch (cat.toLowerCase()) {
      case 'anak': return 'bg-amber-100 text-amber-800 hover:bg-amber-100';
      case 'remaja': return 'bg-purple-100 text-purple-800 hover:bg-purple-100';
      case 'dewasa': return 'bg-indigo-100 text-indigo-800 hover:bg-indigo-100';
      case 'lansia': return 'bg-rose-100 text-rose-800 hover:bg-rose-100';
      default: return 'bg-zinc-100 text-zinc-800 hover:bg-zinc-100';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Data Peserta</h1>
          <p className="text-muted-foreground mt-1">Kelola data peserta acara HUT RI</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Cari nama, no. registrasi..."
              className="pl-9"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          
          <Select value={category} onValueChange={setCategory}>
            <SelectTrigger className="w-full sm:w-[140px]">
              <div className="flex items-center gap-2">
                <Filter className="h-4 w-4" />
                <SelectValue placeholder="Kategori" />
              </div>
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="All">Semua Kategori</SelectItem>
              <SelectItem value="Anak">Anak</SelectItem>
              <SelectItem value="Remaja">Remaja</SelectItem>
              <SelectItem value="Dewasa">Dewasa</SelectItem>
              <SelectItem value="Lansia">Lansia</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <Card>
        <CardContent className="p-0 overflow-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">No</TableHead>
                <TableHead>No. Registrasi</TableHead>
                <TableHead>Nama</TableHead>
                <TableHead>Kategori (Umur)</TableHead>
                <TableHead>L/P</TableHead>
                <TableHead>No. Rumah</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-4" /></TableCell>
                    <TableCell><Skeleton className="h-6 w-20" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-8" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                    <TableCell><Skeleton className="h-5 w-20" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-24 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : currentParticipants.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={8} className="text-center h-32 text-muted-foreground">
                    <div className="flex flex-col items-center justify-center gap-2">
                      <Info className="h-8 w-8 text-muted-foreground/50" />
                      <p>Tidak ada data peserta ditemukan.</p>
                    </div>
                  </TableCell>
                </TableRow>
              ) : (
                currentParticipants.map((p, index) => (
                  <TableRow key={p.id}>
                    <TableCell>{(page - 1) * itemsPerPage + index + 1}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono bg-zinc-50">{p.registrationNumber}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{p.name}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-2">
                        <Badge className={cn("border-0", getCategoryBadgeVariant(p.category))}>
                          {p.category}
                        </Badge>
                        <span className="text-xs text-muted-foreground">({p.age} th)</span>
                      </div>
                    </TableCell>
                    <TableCell>{p.gender === 'L' ? 'Laki-laki' : 'Perempuan'}</TableCell>
                    <TableCell>{p.household?.houseNumber || '-'}</TableCell>
                    <TableCell>
                      {p.hasAttended ? (
                        <Badge className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 border-0 flex items-center gap-1 w-fit">
                          <CheckCircle2 className="h-3 w-3" /> Hadir
                        </Badge>
                      ) : (
                        <Badge variant="outline" className="text-zinc-500 bg-zinc-50">
                          Belum Hadir
                        </Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        {!p.hasAttended && (
                          <Button 
                            variant="outline" 
                            size="sm" 
                            className="h-8 text-emerald-600 hover:text-emerald-700 hover:bg-emerald-50 border-emerald-200"
                            onClick={() => handleCheckin(p.registrationNumber)}
                          >
                            <CheckCircle2 className="h-4 w-4 mr-1" /> Check-in
                          </Button>
                        )}
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 text-amber-600 hover:text-amber-700 hover:bg-amber-50 border-amber-200"
                          onClick={() => {
                            setEditData(p);
                            setIsEditDialogOpen(true);
                          }}
                        >
                          <Pencil className="h-4 w-4" />
                        </Button>
                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 text-red-600 hover:text-red-700 hover:bg-red-50 border-red-200"
                          onClick={() => {
                            setDeleteId(p.id);
                            setIsDeleteDialogOpen(true);
                          }}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="flex items-center justify-between">
          <div className="text-sm text-muted-foreground">
            Menampilkan {(page - 1) * itemsPerPage + 1} - {Math.min(page * itemsPerPage, participants.length)} dari {participants.length} peserta
          </div>
          <div className="flex gap-2">
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.max(1, p - 1))}
              disabled={page === 1}
            >
              Sebelumnya
            </Button>
            <div className="flex items-center gap-1">
              {Array.from({ length: totalPages }).map((_, i) => (
                <Button
                  key={i}
                  variant={page === i + 1 ? "default" : "outline"}
                  size="sm"
                  className={cn("w-8 h-8 p-0", page === i + 1 && "bg-red-600 hover:bg-red-700 text-white")}
                  onClick={() => setPage(i + 1)}
                >
                  {i + 1}
                </Button>
              ))}
            </div>
            <Button 
              variant="outline" 
              size="sm" 
              onClick={() => setPage(p => Math.min(totalPages, p + 1))}
              disabled={page === totalPages}
            >
              Selanjutnya
            </Button>
          </div>
        </div>
      )}

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Data Peserta</DialogTitle>
            <DialogDescription>Perbarui informasi peserta</DialogDescription>
          </DialogHeader>
          {editData && (
            <form onSubmit={handleEditSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-name">Nama Lengkap</Label>
                <Input
                  id="edit-name"
                  value={editData.name}
                  onChange={(e) => setEditData({...editData, name: e.target.value})}
                  required
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="edit-age">Umur</Label>
                  <Input
                    id="edit-age"
                    type="number"
                    value={editData.age}
                    onChange={(e) => setEditData({...editData, age: parseInt(e.target.value) || 0})}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="edit-gender">Jenis Kelamin</Label>
                  <Select 
                    value={editData.gender} 
                    onValueChange={(val) => setEditData({...editData, gender: val})}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Pilih Gender" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="L">Laki-laki</SelectItem>
                      <SelectItem value="P">Perempuan</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="flex justify-end gap-2 pt-4">
                <Button type="button" variant="outline" onClick={() => setIsEditDialogOpen(false)}>Batal</Button>
                <Button type="submit" disabled={isActionLoading}>
                  {isActionLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                  Simpan Perubahan
                </Button>
              </div>
            </form>
          )}
        </DialogContent>
      </Dialog>

      {/* Delete Confirmation Dialog */}
      <Dialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Hapus Data Peserta</DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus data peserta ini? 
              Tindakan ini tidak dapat dibatalkan.
            </DialogDescription>
          </DialogHeader>
          <div className="flex justify-end gap-2 pt-4">
            <Button type="button" variant="outline" onClick={() => setIsDeleteDialogOpen(false)}>Batal</Button>
            <Button type="button" variant="destructive" onClick={handleDelete} disabled={isActionLoading}>
              {isActionLoading ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
              Ya, Hapus Data
            </Button>
          </div>
        </DialogContent>
      </Dialog>
      
      <div className="pt-4 text-center text-sm text-muted-foreground">
        <p>
          <a href="https://zandev.id" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">
            © Zandev
          </a>
        </p>
      </div>
    </div>
  );
}
