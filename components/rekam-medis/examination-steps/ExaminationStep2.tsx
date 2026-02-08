'use client';

import { useState } from 'react';
import { Examination, DiagnosaEntry } from '@/types/patient';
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
import { Textarea } from '@/components/ui/textarea';
import { Plus, Trash2 } from 'lucide-react';

interface ExaminationStep2Props {
  data: Partial<Examination>;
  onNext: (data: Partial<Examination>) => void;
  onBack: () => void;
  onCancel: () => void;
}

export default function ExaminationStep2({ data, onNext, onBack, onCancel }: ExaminationStep2Props) {
  const [diagnosa, setDiagnosa] = useState<DiagnosaEntry[]>(data.diagnosa || []);
  const [tindakan, setTindakan] = useState<DiagnosaEntry[]>(data.tindakan || []);
  const [showDiagnosaModal, setShowDiagnosaModal] = useState(false);
  const [showTindakanModal, setShowTindakanModal] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const [modalType, setModalType] = useState<'diagnosa' | 'tindakan'>('diagnosa');

  const handleAddDiagnosa = () => {
    if (inputValue.trim()) {
      setDiagnosa([...diagnosa, { id: Date.now().toString(), deskripsi: inputValue }]);
      setInputValue('');
      setShowDiagnosaModal(false);
    }
  };

  const handleAddTindakan = () => {
    if (inputValue.trim()) {
      setTindakan([...tindakan, { id: Date.now().toString(), deskripsi: inputValue }]);
      setInputValue('');
      setShowTindakanModal(false);
    }
  };

  const handleRemoveDiagnosa = (id: string) => {
    setDiagnosa(diagnosa.filter(d => d.id !== id));
  };

  const handleRemoveTindakan = (id: string) => {
    setTindakan(tindakan.filter(t => t.id !== id));
  };

  const handleNext = () => {
    onNext({ ...data, diagnosa, tindakan });
  };

  return (
    <ScrollArea className="h-full overflow-y-auto">
      <div className="p-6 max-w-4xl space-y-6 mx-auto">
        <div>
          <h3 className="text-lg font-bold mb-4">Diagnosa & Tindakan</h3>
        </div>

        {/* Diagnosa Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold">Diagnosa</h4>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setModalType('diagnosa');
                setShowDiagnosaModal(true);
              }}
              className="gap-1"
            >
              <Plus className="w-4 h-4" />
              Tambah Diagnosa
            </Button>
          </div>
          <div className="space-y-2">
            {diagnosa.length === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada diagnosa</p>
            ) : (
              diagnosa.map(d => (
                <div key={d.id} className="flex items-center justify-between p-3 border border-border rounded bg-card">
                  <span>{d.deskripsi}</span>
                  <button
                    onClick={() => handleRemoveDiagnosa(d.id)}
                    className="p-1 hover:bg-destructive/10 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Tindakan Section */}
        <div className="pt-4 border-t border-border">
          <div className="flex items-center justify-between mb-3">
            <h4 className="font-semibold">Tindakan</h4>
            <Button
              size="sm"
              variant="outline"
              onClick={() => {
                setModalType('tindakan');
                setShowTindakanModal(true);
              }}
              className="gap-1"
            >
              <Plus className="w-4 h-4" />
              Tambah Tindakan
            </Button>
          </div>
          <div className="space-y-2">
            {tindakan.length === 0 ? (
              <p className="text-sm text-muted-foreground">Belum ada tindakan</p>
            ) : (
              tindakan.map(t => (
                <div key={t.id} className="flex items-center justify-between p-3 border border-border rounded bg-card">
                  <span>{t.deskripsi}</span>
                  <button
                    onClick={() => handleRemoveTindakan(t.id)}
                    className="p-1 hover:bg-destructive/10 rounded transition-colors"
                  >
                    <Trash2 className="w-4 h-4 text-destructive" />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="flex gap-3 justify-end pt-6 border-t border-border">
          <Button variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button variant="outline" onClick={onBack}>
            Kembali
          </Button>
          <Button onClick={handleNext}>
            Selanjutnya
          </Button>
        </div>
      </div>

      {/* Modal for Diagnosa */}
      <Dialog open={showDiagnosaModal} onOpenChange={setShowDiagnosaModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Diagnosa</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="Deskripsi diagnosa..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="min-h-[100px]"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowDiagnosaModal(false)}>
              Batal
            </Button>
            <Button onClick={handleAddDiagnosa}>
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Modal for Tindakan */}
      <Dialog open={showTindakanModal} onOpenChange={setShowTindakanModal}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Tambah Tindakan</DialogTitle>
          </DialogHeader>
          <Textarea
            placeholder="Deskripsi tindakan..."
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            className="min-h-[100px]"
          />
          <DialogFooter>
            <Button variant="outline" onClick={() => setShowTindakanModal(false)}>
              Batal
            </Button>
            <Button onClick={handleAddTindakan}>
              Simpan
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </ScrollArea>
  );
}
