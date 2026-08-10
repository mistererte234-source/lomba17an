"use client";

import { useState, useEffect } from "react";
import { toast } from "sonner";
import { Settings, Save, Loader2 } from "lucide-react";

import { getEventSettings, updateEventSettings } from "@/actions/settings";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingsPage() {
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [formData, setFormData] = useState({
    eventName: "",
    eventDate: "",
    eventTime: "",
    location: ""
  });

  useEffect(() => {
    async function loadSettings() {
      try {
        const data = await getEventSettings();
        if (data) {
          setFormData({
            eventName: data.eventName || "",
            eventDate: data.eventDate || "",
            eventTime: data.eventTime || "",
            location: data.location || ""
          });
        }
      } catch (error) {
        toast.error("Gagal memuat pengaturan");
      } finally {
        setIsLoading(false);
      }
    }
    loadSettings();
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);

    try {
      const result = await updateEventSettings(formData);
      
      if (result.success) {
        toast.success("Pengaturan berhasil disimpan");
      } else {
        toast.error(result.error || "Gagal menyimpan pengaturan");
      }
    } catch (error) {
      toast.error("Terjadi kesalahan sistem");
    } finally {
      setIsSaving(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <div className="flex items-center space-x-2">
        <Settings className="h-6 w-6 text-red-600" />
        <h1 className="text-3xl font-bold tracking-tight text-zinc-900">Pengaturan Acara</h1>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Detail Acara</CardTitle>
          <CardDescription>
            Konfigurasi informasi acara yang akan ditampilkan di halaman pendaftaran.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="flex justify-center p-8">
              <Loader2 className="h-8 w-8 animate-spin text-red-500" />
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="eventName">Nama Acara</Label>
                <Input
                  id="eventName"
                  name="eventName"
                  value={formData.eventName}
                  onChange={handleChange}
                  placeholder="Contoh: HUT RI ke-81 Griya Airlangga"
                  required
                />
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="eventDate">Tanggal Acara</Label>
                  <Input
                    id="eventDate"
                    name="eventDate"
                    type="date"
                    value={formData.eventDate}
                    onChange={handleChange}
                    required
                  />
                </div>
                
                <div className="space-y-2">
                  <Label htmlFor="eventTime">Jam Acara</Label>
                  <Input
                    id="eventTime"
                    name="eventTime"
                    type="time"
                    value={formData.eventTime}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="location">Lokasi</Label>
                <Input
                  id="location"
                  name="location"
                  value={formData.location}
                  onChange={handleChange}
                  placeholder="Contoh: Lapangan Utama Griya Airlangga"
                  required
                />
              </div>
              
              <div className="pt-4">
                <Button 
                  type="submit" 
                  className="bg-red-600 hover:bg-red-700 text-white"
                  disabled={isSaving}
                >
                  {isSaving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Menyimpan...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      Simpan Pengaturan
                    </>
                  )}
                </Button>
              </div>
            </form>
          )}
        </CardContent>
      </Card>
      
      <div className="pt-8 text-center text-sm text-muted-foreground">
        <p>
          <a href="https://zandev.id" target="_blank" rel="noopener noreferrer" className="hover:text-red-600 transition-colors">
            © Zandev
          </a>
        </p>
      </div>
    </div>
  );
}
