'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Plus, Trash2, Edit2 } from 'lucide-react';

interface Medicine {
  id: string;
  nama: string;
  satuan: string;
  stok: number;
  harga: number;
  tanggalExpired: string;
}

const INITIAL_MEDICINES: Medicine[] = [
  { id: '1', nama: 'Paracetamol 500mg', satuan: 'Tablet', stok: 150, harga: 2500, tanggalExpired: '2025-12-31' },
  { id: '2', nama: 'Amoxicillin 500mg', satuan: 'Tablet', stok: 80, harga: 5000, tanggalExpired: '2025-10-15' },
  { id: '3', nama: 'Ibuprofen 400mg', satuan: 'Tablet', stok: 120, harga: 3500, tanggalExpired: '2025-11-20' },
  { id: '4', nama: 'Vitamin C 500mg', satuan: 'Tablet', stok: 200, harga: 1500, tanggalExpired: '2026-01-30' },
  { id: '5', nama: 'Asam Folat 400mcg', satuan: 'Tablet', stok: 90, harga: 8000, tanggalExpired: '2025-09-10' },
  { id: '6', nama: 'Besi 325mg', satuan: 'Tablet', stok: 75, harga: 6500, tanggalExpired: '2025-12-05' },
  { id: '7', nama: 'Cephalexin 500mg', satuan: 'Kapsul', stok: 60, harga: 7000, tanggalExpired: '2025-08-22' },
];

export default function StokObatPage() {
  const [medicines, setMedicines] = useState<Medicine[]>(INITIAL_MEDICINES);
  const [showRestokModal, setShowRestokModal] = useState(false);
  const [restokData, setRestokData] = useState({
    medicineName: '',
    quantity: '',
    unit: 'Tablet',
    harga: '',
    tanggalExpired: '',
  });
  const [searchQuery, setSearchQuery] = useState('');

  const filteredMedicines = medicines.filter(m =>
    m.nama.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleRestok = () => {
    if (restokData.medicineName && restokData.quantity) {
      const existingMedicine = medicines.find(m => m.nama === restokData.medicineName);
      if (existingMedicine) {
        setMedicines(medicines.map(m =>
          m.id === existingMedicine.id
            ? {
              ...m,
              stok: m.stok + parseInt(restokData.quantity),
              harga: restokData.harga ? parseInt(restokData.harga) : m.harga,
              tanggalExpired: restokData.tanggalExpired || m.tanggalExpired,
            }
            : m
        ));
      } else {
        const newMedicine: Medicine = {
          id: Date.now().toString(),
          nama: restokData.medicineName,
          satuan: restokData.unit,
          stok: parseInt(restokData.quantity),
          harga: parseInt(restokData.harga) || 0,
          tanggalExpired: restokData.tanggalExpired || new Date().toISOString().split('T')[0],
        };
        setMedicines([...medicines, newMedicine]);
      }
      setRestokData({ medicineName: '', quantity: '', unit: 'Tablet', harga: '', tanggalExpired: '' });
      setShowRestokModal(false);
    }
  };

  const handleDeleteMedicine = (id: string) => {
    setMedicines(medicines.filter(m => m.id !== id));
  };

  return (
    <div className="flex-1 flex flex-col">
      <div className="p-6 border-b border-border bg-card">
        <h1 className="text-3xl font-bold text-foreground mb-4">Stok Obat</h1>
        <div className="flex gap-3">
          <div className="flex-1">
            <Input
              placeholder="Cari nama obat..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <Button
            onClick={() => setShowRestokModal(true)}
            className="gap-2"
          >
            <Plus className="w-4 h-4" />
            Restok Obat
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        <div className="p-6">
          {filteredMedicines.length === 0 ? (
            <div className="text-center py-12">
              <p className="text-muted-foreground">Tidak ada data obat</p>
            </div>
          ) : (
            <Card>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-sm">
                    <thead>
                      <tr className="border-b border-border bg-muted/50">
                        <th className="text-left py-3 px-4 font-semibold">Nama Obat</th>
                        <th className="text-left py-3 px-4 font-semibold">Satuan</th>
                        <th className="text-center py-3 px-4 font-semibold">Stok</th>
                        <th className="text-right py-3 px-4 font-semibold">Harga/Unit</th>
                        <th className="text-center py-3 px-4 font-semibold">Exp. Date</th>
                        <th className="text-center py-3 px-4 font-semibold">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredMedicines.map((medicine) => {
                        const isExpiringSoon = new Date(medicine.tanggalExpired) < new Date(Date.now() + 30 * 24 * 60 * 60 * 1000);
                        return (
                          <tr key={medicine.id} className={`border-b border-border hover:bg-muted/30 ${isExpiringSoon ? 'bg-red-50' : ''}`}>
                            <td className="py-3 px-4 font-medium">{medicine.nama}</td>
                            <td className="py-3 px-4">{medicine.satuan}</td>
                            <td className={`py-3 px-4 text-center font-bold ${medicine.stok < 50 ? 'text-destructive' : ''}`}>
                              {medicine.stok}
                            </td>
                            <td className="py-3 px-4 text-right">Rp {medicine.harga.toLocaleString('id-ID')}</td>
                            <td className={`py-3 px-4 text-center text-xs ${isExpiringSoon ? 'font-bold text-destructive' : ''}`}>
                              {medicine.tanggalExpired}
                            </td>
                            <td className="py-3 px-4 text-center">
                              <button
                                onClick={() => handleDeleteMedicine(medicine.id)}
                                className="p-1 hover:bg-destructive/10 rounded transition-colors inline-block"
                              >
                                <Trash2 className="w-4 h-4 text-destructive" />
                              </button>
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          )}
        </div>
      </ScrollArea>

      {/* Restok Modal */}
      <Dialog open={showRestokModal} onOpenChange={setShowRestokModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Restok Obat</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Nama Obat</label>
              <select
                value={restokData.medicineName}
                onChange={(e) => setRestokData({ ...restokData, medicineName: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded bg-background"
              >
                <option value="">Pilih atau buat obat baru...</option>
                {medicines.map(m => (
                  <option key={m.id} value={m.nama}>{m.nama}</option>
                ))}
              </select>
              {!medicines.find(m => m.nama === restokData.medicineName) && restokData.medicineName && (
                <p className="text-xs text-muted-foreground mt-1">Akan membuat obat baru</p>
              )}
              {restokData.medicineName === '' && (
                <Input
                  placeholder="Atau ketik nama obat baru..."
                  value={restokData.medicineName}
                  onChange={(e) => setRestokData({ ...restokData, medicineName: e.target.value })}
                  className="mt-2"
                />
              )}
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Jumlah Tambahan</label>
              <Input
                type="number"
                placeholder="Jumlah"
                value={restokData.quantity}
                onChange={(e) => setRestokData({ ...restokData, quantity: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Satuan</label>
              <select
                value={restokData.unit}
                onChange={(e) => setRestokData({ ...restokData, unit: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded bg-background"
              >
                <option>Tablet</option>
                <option>Kapsul</option>
                <option>Botol</option>
                <option>Vial</option>
                <option>Ampul</option>
              </select>
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Harga/Unit</label>
              <Input
                type="number"
                placeholder="Harga"
                value={restokData.harga}
                onChange={(e) => setRestokData({ ...restokData, harga: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Tanggal Expired</label>
              <Input
                type="date"
                value={restokData.tanggalExpired}
                onChange={(e) => setRestokData({ ...restokData, tanggalExpired: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowRestokModal(false)}>
              Batal
            </Button>
            <Button onClick={handleRestok}>
              Simpan Restok
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
