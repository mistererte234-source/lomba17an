import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import * as XLSX from 'xlsx';

export async function GET() {
  try {
    const participants = await prisma.participant.findMany({
      include: {
        household: true,
      },
      orderBy: { registrationNumber: 'asc' },
    });

    const data = participants.map((p, i) => ({
      'No': i + 1,
      'Nomor Rumah': p.household.houseNumber,
      'Nama KK': p.household.headName,
      'No. WA': p.household.phone,
      'Nama Peserta': p.name,
      'Umur': p.age,
      'Kategori': p.category,
      'Jenis Kelamin': p.gender === 'L' ? 'Laki-laki' : 'Perempuan',
      'Status Hadir': p.checkedIn ? 'Hadir' : 'Belum Hadir',
      'Jam Check-in': p.checkInTime ? new Date(p.checkInTime).toLocaleString('id-ID') : '-',
      'No. Registrasi': p.registrationNumber,
    }));

    const wb = XLSX.utils.book_new();
    const ws = XLSX.utils.json_to_sheet(data);
    
    // Set column widths
    ws['!cols'] = [
      { wch: 5 }, { wch: 15 }, { wch: 25 }, { wch: 15 },
      { wch: 25 }, { wch: 5 }, { wch: 10 }, { wch: 12 },
      { wch: 12 }, { wch: 20 }, { wch: 15 },
    ];

    XLSX.utils.book_append_sheet(wb, ws, 'Data Peserta');
    const buf = XLSX.write(wb, { type: 'buffer', bookType: 'xlsx' });

    return new NextResponse(buf, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        'Content-Disposition': 'attachment; filename="data-peserta-hut-ri.xlsx"',
      },
    });
  } catch (error) {
    console.error("Export error:", error);
    return new NextResponse("Failed to export data", { status: 500 });
  }
}
