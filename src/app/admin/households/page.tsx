"use client";

import { useState, useEffect } from "react";
import { useDebounce } from "use-debounce";
import { toast } from "sonner";
import { Search, Eye, Pencil, Trash2, Home, User, Phone, Users, Loader2 } from "lucide-react";

import { getHouseholds, deleteHousehold, updateHousehold } from "@/actions/admin";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Separator } from "@/components/ui/separator";
import { Label } from "@/components/ui/label";

export default function HouseholdsPage() {
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 300);
  const [households, setHouseholds] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  
  const [editData, setEditData] = useState<any>(null);
  const [isEditDialogOpen, setIsEditDialogOpen] = useState(false);
  
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [isActionLoading, setIsActionLoading] = useState(false);

  const fetchHouseholds = async () => {
    setIsLoading(true);
    try {
      const data = await getHouseholds(debouncedSearch);
      setHouseholds(data || []);
    } catch (error) {
      toast.error("Gagal memuat data KK");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchHouseholds();
  }, [debouncedSearch]);

  const handleEditSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editData) return;
    
    setIsActionLoading(true);
    try {
      const result = await updateHousehold(editData.id, {
        houseNumber: editData.houseNumber,
        headName: editData.headName,
        phone: editData.phone,
      });
      if (result.success) {
        toast.success("Data KK berhasil diperbarui");
        setIsEditDialogOpen(false);
        fetchHouseholds();
      } else {
        toast.error((result as any).error || "Gagal memperbarui data");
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
      const result = await deleteHousehold(deleteId);
      if (result.success) {
        toast.success("Data KK berhasil dihapus");
        setIsDeleteDialogOpen(false);
        fetchHouseholds();
        toast.error("Gagal menghapus data");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    } finally {
      setIsActionLoading(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Data KK</h1>
          <p className="text-muted-foreground mt-1">Kelola data Kepala Keluarga terdaftar</p>
        </div>
        
        <div className="relative w-full sm:w-72">
          <Search className="absolute left-3 top-2.5 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Cari no. rumah, nama, WA..."
            className="pl-9"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50px]">No</TableHead>
                <TableHead>Nomor Rumah</TableHead>
                <TableHead>Nama KK</TableHead>
                <TableHead>No. WA</TableHead>
                <TableHead>Jumlah Anggota</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <TableRow key={i}>
                    <TableCell><Skeleton className="h-4 w-4" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-16" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-32" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-24" /></TableCell>
                    <TableCell><Skeleton className="h-4 w-12" /></TableCell>
                    <TableCell className="text-right"><Skeleton className="h-8 w-24 ml-auto" /></TableCell>
                  </TableRow>
                ))
              ) : households.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-32 text-muted-foreground">
                    Tidak ada data KK ditemukan.
                  </TableCell>
                </TableRow>
              ) : (
                households.map((hk, index) => (
                  <TableRow key={hk.id}>
                    <TableCell>{index + 1}</TableCell>
                    <TableCell>
                      <Badge variant="outline" className="font-mono bg-zinc-50">{hk.houseNumber}</Badge>
                    </TableCell>
                    <TableCell className="font-medium">{hk.headName}</TableCell>
                    <TableCell>{hk.phone}</TableCell>
                    <TableCell>
                      <div className="flex items-center gap-1.5">
                        <Users className="h-3.5 w-3.5 text-muted-foreground" />
                        <span>{hk.participants?.length || 0} orang</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" size="icon" className="h-8 w-8 text-blue-600 hover:text-blue-700 hover:bg-blue-50 border-blue-200">
                              <Eye className="h-4 w-4" />
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="max-w-md">
                            <DialogHeader>
                              <DialogTitle>Detail Keluarga</DialogTitle>
                              <DialogDescription>Informasi lengkap Kepala Keluarga dan Anggota</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="flex items-center gap-2">
                                <Home className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">Nomor Rumah:</span>
                                <span>{hk.houseNumber}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <User className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">Kepala Keluarga:</span>
                                <span>{hk.headName}</span>
                              </div>
                              <div className="flex items-center gap-2">
                                <Phone className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">No. WhatsApp:</span>
                                <span>{hk.phone}</span>
                              </div>
                              
                              <Separator />
                              
                              <div>
                                <h4 className="font-medium flex items-center gap-2 mb-3">
                                  <Users className="h-4 w-4" /> Daftar Anggota ({hk.participants?.length || 0})
                                </h4>
                                {hk.participants?.length > 0 ? (
                                  <ul className="space-y-2">
                                    {hk.participants.map((p: any) => (
                                      <li key={p.id} className="text-sm p-2 bg-zinc-50 rounded-md border flex justify-between items-center">
                                        <span>{p.name}</span>
                                        <Badge variant="secondary">{p.category}</Badge>
                                      </li>
                                    ))}
                                  </ul>
                                ) : (
                                  <p className="text-sm text-muted-foreground italic">Belum ada anggota yang didaftarkan</p>
                                )}
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>

                        <Button 
                          variant="outline" 
                          size="icon" 
                          className="h-8 w-8 text-amber-600 hover:text-amber-700 hover:bg-amber-50 border-amber-200"
                          onClick={() => {
                            setEditData(hk);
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
                            setDeleteId(hk.id);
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

      {/* Edit Dialog */}
      <Dialog open={isEditDialogOpen} onOpenChange={setIsEditDialogOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Edit Data KK</DialogTitle>
            <DialogDescription>Perbarui informasi Kepala Keluarga</DialogDescription>
          </DialogHeader>
          {editData && (
            <form onSubmit={handleEditSubmit} className="space-y-4 py-4">
              <div className="space-y-2">
                <Label htmlFor="edit-houseNumber">Nomor Rumah</Label>
                <Input
                  id="edit-houseNumber"
                  value={editData.houseNumber}
                  onChange={(e) => setEditData({...editData, houseNumber: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-headName">Nama KK</Label>
                <Input
                  id="edit-headName"
                  value={editData.headName}
                  onChange={(e) => setEditData({...editData, headName: e.target.value})}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="edit-phone">No. WhatsApp</Label>
                <Input
                  id="edit-phone"
                  value={editData.phone}
                  onChange={(e) => setEditData({...editData, phone: e.target.value})}
                  required
                />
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
            <DialogTitle>Hapus Data KK</DialogTitle>
            <DialogDescription>
              Apakah Anda yakin ingin menghapus data KK ini? Semua data anggota yang terkait juga akan terhapus.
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
