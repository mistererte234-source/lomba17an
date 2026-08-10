"use client";

import { useEffect, useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { FileDown, Download, Table as TableIcon, Loader2 } from "lucide-react";

export default function ExportPage() {
  const [participants, setParticipants] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isExporting, setIsExporting] = useState(false);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      // We can fetch data via a server action or an API route. 
      // For simplicity, let's fetch from the API route we will create.
      // Wait, we need to get raw JSON for preview. 
      // We can create a quick server action, but let's just use the api route if it returns JSON, 
      // or we can fetch a preview action. 
      // Let's assume we have a getParticipants action in admin.
      const { getParticipants } = await import("@/actions/admin");
      const data = await getParticipants();
      setParticipants(data);
    } catch (error) {
      console.error("Failed to fetch participants preview", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleExport = () => {
    setIsExporting(true);
    // Simple way to trigger file download from an API route
    window.open('/api/export', '_blank');
    
    // Reset export state after a short delay since we can't easily track window.open completion
    setTimeout(() => {
      setIsExporting(false);
    }, 2000);
  };

  return (
    <div className="container max-w-6xl py-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
        <div>
          <h1 className="text-3xl font-bold text-red-600 flex items-center">
            <FileDown className="w-8 h-8 mr-3" />
            Export Data
          </h1>
          <p className="text-gray-500 mt-2">Export data peserta ke format Excel (.xlsx)</p>
        </div>
        
        <Button 
          onClick={handleExport} 
          disabled={isExporting || isLoading}
          className="bg-green-600 hover:bg-green-700 text-white font-semibold px-6 py-6 h-auto text-lg shadow-lg"
        >
          {isExporting ? (
            <><Loader2 className="w-6 h-6 mr-2 animate-spin" /> Sedang Proses...</>
          ) : (
            <><Download className="w-6 h-6 mr-2" /> Export ke Excel</>
          )}
        </Button>
      </div>

      <Card className="p-6">
        <div className="flex justify-between items-center mb-6">
          <h3 className="font-semibold text-lg flex items-center">
            <TableIcon className="w-5 h-5 mr-2 text-gray-500" />
            Preview Data
          </h3>
          <Badge variant="outline" className="text-sm px-3 py-1">
            Total: {participants.length} Peserta
          </Badge>
        </div>

        {isLoading ? (
          <div className="flex flex-col items-center justify-center p-12 text-gray-500">
            <Loader2 className="w-8 h-8 mb-4 animate-spin text-red-500" />
            <p>Memuat data preview...</p>
          </div>
        ) : (
          <div className="rounded-md border overflow-x-auto max-h-[600px] overflow-y-auto">
            <Table>
              <TableHeader className="bg-gray-50 sticky top-0 z-10 shadow-sm">
                <TableRow>
                  <TableHead className="w-[50px] whitespace-nowrap">No</TableHead>
                  <TableHead className="whitespace-nowrap">No. Registrasi</TableHead>
                  <TableHead className="whitespace-nowrap">Nama Peserta</TableHead>
                  <TableHead className="whitespace-nowrap">Nama KK</TableHead>
                  <TableHead className="whitespace-nowrap">Blok/Rumah</TableHead>
                  <TableHead className="whitespace-nowrap">Kategori</TableHead>
                  <TableHead className="whitespace-nowrap">Status Kehadiran</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {participants.length === 0 ? (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10 text-gray-500">
                      Belum ada data peserta
                    </TableCell>
                  </TableRow>
                ) : (
                  participants.map((p, index) => (
                    <TableRow key={p.id}>
                      <TableCell>{index + 1}</TableCell>
                      <TableCell className="font-medium">{p.registrationNumber}</TableCell>
                      <TableCell>{p.name}</TableCell>
                      <TableCell>{p.household?.headName}</TableCell>
                      <TableCell>Blok {p.household?.houseNumber}</TableCell>
                      <TableCell>{p.category}</TableCell>
                      <TableCell>
                        {p.checkedIn ? (
                          <Badge className="bg-green-100 text-green-800 hover:bg-green-200 border-none">Hadir</Badge>
                        ) : (
                          <Badge variant="outline" className="text-gray-500">Belum Hadir</Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))
                )}
              </TableBody>
            </Table>
          </div>
        )}
      </Card>
      
      <div className="mt-12 text-center text-sm text-gray-400 pb-8">
          Sistem Registrasi HUT RI 81 &copy; 2026. <a href="https://zandev.id" className="hover:text-red-500 transition-colors">Powered by Zandev</a>
      </div>
    </div>
  );
}
