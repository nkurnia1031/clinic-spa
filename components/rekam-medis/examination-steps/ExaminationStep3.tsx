'use client';

import { useState } from 'react';
import { Examination, PrescriptionEntry } from '@/types/patient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { Plus, Trash2 } from 'lucide-react';

interface ExaminationStep3Props {
  data: Partial<Examination>;
  onComplete: (data: Partial<Examination>) => void;
  onBack: () => void;
  onCancel: () => void;
}

export default function ExaminationStep3({ data, onComplete, onBack, onCancel }: ExaminationStep3Props) {
  const [resep, setResep] = useState<PrescriptionEntry[]>(data.resep || []);
  const [showResepModal, setShowResepModal] = useState(false);
  const [formData, setFormData] = useState({
    obat: '',
    dosis: '',
    jumlah: '',
    aturan: '',
  });

  const SAMPLE_MEDICINES = [
    'Paracetamol 500mg',
    'Amoxicillin 500mg',
    'Ibuprofen 400mg',
    'Metformin 500mg',
    'Vitamin C 500mg',
    'Asam Folat 400mcg',
    'Besi 325mg',
    'Cephalexin 500mg',
  ];

  const handleAddResep = () => {
    if (formData.obat && formData.dosis && formData.jumlah && formData.aturan) {
      setResep([...resep, { id: Date.now().toString(), ...formData }]);
      setFormData({ obat: '', dosis: '', jumlah: '', aturan: '' });
      setShowResepModal(false);
    }
  };

  const handleRemoveResep = (id: string) => {
    setResep(resep.filter(r => r.id !== id));
  };

  const handleComplete = () => {
    onComplete({ ...data, resep });
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6 max-w-4xl space-y-6 mx-auto">
        <div>
          <h3 className="text-lg font-bold mb-4">Resep Obat</h3>
        </div>

        <div className="flex items-center justify-between">
          <h4 className="font-semibold">Daftar Resep</h4>
          <Button
            size="sm"
            variant="outline"
            onClick={() => setShowResepModal(true)}
            className="gap-1"
          >
            <Plus className="w-4 h-4" />
            Tambah Resep
          </Button>
        </div>

        <div className="space-y-2">
          {resep.length === 0 ? (
            <p className="text-sm text-muted-foreground">Belum ada resep</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border">
                    <th className="text-left py-2 px-3 font-semibold">Obat</th>
                    <th className="text-left py-2 px-3 font-semibold">Dosis</th>
                    <th className="text-left py-2 px-3 font-semibold">Jumlah</th>
                    <th className="text-left py-2 px-3 font-semibold">Aturan Pakai</th>
                    <th className="text-left py-2 px-3 font-semibold">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {resep.map(r => (
                    <tr key={r.id} className="border-b border-border hover:bg-muted/50">
                      <td className="py-2 px-3">{r.obat}</td>
                      <td className="py-2 px-3">{r.dosis}</td>
                      <td className="py-2 px-3">{r.jumlah}</td>
                      <td className="py-2 px-3">{r.aturan}</td>
                      <td className="py-2 px-3">
                        <button
                          onClick={() => handleRemoveResep(r.id)}
                          className="p-1 hover:bg-destructive/10 rounded transition-colors"
                        >
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>

        <div className="flex gap-3 justify-end pt-6 border-t border-border">
          <Button variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button variant="outline" onClick={onBack}>
            Kembali
          </Button>
          <Button onClick={handleComplete} className="bg-primary hover:bg-primary/90">
            Simpan & Selesai
          </Button>
        </div>
      </div>

      {/* Modal for Resep */}
      <Dialog open={showResepModal} onOpenChange={setShowResepModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Resep Obat</DialogTitle>
          </DialogHeader>
          <div className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-1 block">Pilih Obat</label>
              <select
                value={formData.obat}
                onChange={(e) => setFormData({ ...formData, obat: e.target.value })}
                className="w-full px-3 py-2 border border-border rounded bg-background"
              >
                <option value="">Pilih obat dari daftar...</option>
                {SAMPLE_MEDICINES.map(med => (
                  <option key={med} value={med}>{med}</option>
                ))}
              </select>
              {formData.obat === '' && (
                <Input
                  placeholder="Atau ketik nama obat baru..."
                  value={formData.obat}
                  onChange={(e) => setFormData({ ...formData, obat: e.target.value })}
                  className="mt-2"
                />
              )}
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Dosis</label>
              <Input
                placeholder="Cth: 500mg"
                value={formData.dosis}
                onChange={(e) => setFormData({ ...formData, dosis: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Jumlah</label>
              <Input
                placeholder="Cth: 10 tablet"
                value={formData.jumlah}
                onChange={(e) => setFormData({ ...formData, jumlah: e.target.value })}
              />
            </div>
            <div>
              <label className="text-sm font-medium mb-1 block">Aturan Pakai</label>
              <Input
                placeholder="Cth: 2x sehari setelah makan"
                value={formData.aturan}
                onChange={(e) => setFormData({ ...formData, aturan: e.target.value })}
              />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowResepModal(false)}>
              Batal
            </Button>
            <Button onClick={handleAddResep}>
              Simpan Resep
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
