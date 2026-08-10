'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm, useFieldArray } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { toast } from 'sonner';
import { Home, User, Phone, Users, Loader2, ArrowLeft } from 'lucide-react';
import { registerHousehold } from '@/actions/registration';
import { registrationSchema, type RegistrationInput } from '@/lib/validations';
import { calculateCategory } from '@/lib/utils';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectTrigger, SelectValue, SelectContent, SelectItem } from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';
import { Footer } from '@/components/footer';

export default function RegisterPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [familySize, setFamilySize] = useState(1);

  const form = useForm<RegistrationInput>({
    resolver: zodResolver(registrationSchema),
    defaultValues: {
      houseNumber: '',
      headName: '',
      phone: '',
      members: [{ name: '', age: 0, gender: 'L' }],
    },
  });

  const { control, handleSubmit, watch, setValue, register, formState: { errors } } = form;
  const { fields, append, remove } = useFieldArray({ control, name: 'members' });

  const handleFamilySizeChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let size = parseInt(e.target.value) || 0;
    if (size > 20) size = 20;
    if (size < 1) size = 1;
    
    setFamilySize(size);
    
    const currentLength = fields.length;
    if (size > currentLength) {
      for (let i = currentLength; i < size; i++) {
        append({ name: '', age: 0, gender: 'L' });
      }
    } else if (size < currentLength) {
      for (let i = currentLength - 1; i >= size; i--) {
        remove(i);
      }
    }
  };

  const onSubmit = async (data: RegistrationInput) => {
    setIsSubmitting(true);
    try {
      const result = await registerHousehold(data);
      if (result.success && result.householdId) {
        toast.success('Registrasi berhasil!');
        router.push(`/success/${result.householdId}`);
      } else {
        toast.error(result.error || 'Terjadi kesalahan saat registrasi');
      }
    } catch (error) {
      toast.error('Gagal terhubung ke server');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 flex flex-col">
      <div className="flex-1 container mx-auto px-4 py-8 max-w-3xl">
        <Link href="/" className="inline-flex items-center text-red-600 hover:text-red-700 font-medium mb-8 group">
          <ArrowLeft className="w-4 h-4 mr-2 group-hover:-translate-x-1 transition-transform" />
          Kembali ke Beranda
        </Link>
        
        <Card className="border-none shadow-xl rounded-2xl overflow-hidden">
          <div className="h-2 bg-gradient-to-r from-red-500 to-red-600 w-full" />
          <CardHeader className="text-center pb-8 pt-8">
            <CardTitle className="text-3xl font-bold text-zinc-900">Form Pendaftaran</CardTitle>
            <CardDescription className="text-base mt-2">
              Daftarkan keluarga Anda untuk mengikuti kegiatan HUT RI ke-81
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              {/* Household Info */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold border-b pb-2 flex items-center gap-2">
                  <Home className="w-5 h-5 text-red-500" /> Data Keluarga
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="houseNumber">Nomor Rumah (Blok/No)</Label>
                    <Input id="houseNumber" placeholder="Contoh: A/12" {...register('houseNumber')} />
                    {errors.houseNumber && <p className="text-sm text-red-500">{errors.houseNumber.message}</p>}
                  </div>
                  
                  <div className="space-y-2">
                    <Label htmlFor="headName">Nama Kepala Keluarga</Label>
                    <Input id="headName" placeholder="Nama Lengkap" {...register('headName')} />
                    {errors.headName && <p className="text-sm text-red-500">{errors.headName.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="phone">Nomor WhatsApp</Label>
                    <div className="relative">
                      <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500">+62</span>
                      <Input id="phone" placeholder="81234567890" className="pl-12" {...register('phone')} />
                    </div>
                    {errors.phone && <p className="text-sm text-red-500">{errors.phone.message}</p>}
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="familySize">Jumlah Anggota Keluarga (Ikut Lomba)</Label>
                    <Input 
                      id="familySize" 
                      type="number" 
                      min={1} max={20}
                      value={familySize}
                      onChange={handleFamilySizeChange}
                    />
                  </div>
                </div>
              </div>

              {/* Participants */}
              <div className="space-y-6">
                <h3 className="text-lg font-semibold border-b pb-2 flex items-center gap-2">
                  <Users className="w-5 h-5 text-red-500" /> Data Peserta Lomba
                </h3>
                
                <div className="space-y-6">
                  {fields.map((field, index) => {
                    const age = watch(`members.${index}.age`);
                    const category = calculateCategory(age);
                    
                    return (
                      <div key={field.id} className="p-4 rounded-xl bg-zinc-50 border border-zinc-200 space-y-4">
                        <div className="flex items-center justify-between">
                          <h4 className="font-medium text-zinc-700">Peserta #{index + 1}</h4>
                          <Badge variant="outline" className="bg-white">
                            Kategori: {category}
                          </Badge>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                          <div className="md:col-span-6 space-y-2">
                            <Label>Nama Lengkap</Label>
                            <Input placeholder="Nama peserta" {...register(`members.${index}.name`)} />
                            {errors.members?.[index]?.name && (
                              <p className="text-sm text-red-500">{errors.members[index]?.name?.message}</p>
                            )}
                          </div>
                          
                          <div className="md:col-span-3 space-y-2">
                            <Label>Umur</Label>
                            <Input 
                              type="number" 
                              placeholder="0" 
                              {...register(`members.${index}.age`, { valueAsNumber: true })} 
                            />
                            {errors.members?.[index]?.age && (
                              <p className="text-sm text-red-500">{errors.members[index]?.age?.message}</p>
                            )}
                          </div>

                          <div className="md:col-span-3 space-y-2">
                            <Label>Jenis Kelamin</Label>
                            <Select 
                              onValueChange={(val: 'L' | 'P') => setValue(`members.${index}.gender`, val)} 
                              defaultValue={field.gender}
                            >
                              <SelectTrigger>
                                <SelectValue placeholder="Pilih" />
                              </SelectTrigger>
                              <SelectContent>
                                <SelectItem value="L">Laki-laki</SelectItem>
                                <SelectItem value="P">Perempuan</SelectItem>
                              </SelectContent>
                            </Select>
                            {errors.members?.[index]?.gender && (
                              <p className="text-sm text-red-500">{errors.members[index]?.gender?.message}</p>
                            )}
                          </div>
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <Button type="submit" className="w-full h-14 text-lg font-bold bg-red-600 hover:bg-red-700" disabled={isSubmitting}>
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  'Kirim Pendaftaran'
                )}
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>
      <Footer />
    </div>
  );
}
