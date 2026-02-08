'use client';

import { useState } from 'react';
import { Examination } from '@/types/patient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { ScrollArea } from '@/components/ui/scroll-area';

interface ExaminationStep1Props {
  data: Partial<Examination>;
  onNext: (data: Partial<Examination>) => void;
  onCancel: () => void;
}

export default function ExaminationStep1({ data, onNext, onCancel }: ExaminationStep1Props) {
  const [formData, setFormData] = useState<Partial<Examination>>(data);

  const handleChange = (field: string, value: string) => {
    const newData = { ...formData };
    if (field.startsWith('vital.')) {
      const vitalField = field.split('.')[1];
      newData.vitalSigns = { ...formData.vitalSigns!, [vitalField]: value };
    } else {
      (newData as any)[field] = value;
    }
    setFormData(newData);
  };

  return (
    <div className="h-full overflow-y-auto">
      <div className="p-6 max-w-2xl space-y-6 mx-auto">
        <div>
          <h3 className="text-lg font-bold mb-4">Tanda Vital & Identitas</h3>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-sm font-medium mb-1 block">TD (Tekanan Darah)</label>
            <Input
              placeholder="120/80"
              value={formData.vitalSigns?.td || ''}
              onChange={(e) => handleChange('vital.td', e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">BB (Berat Badan) kg</label>
            <Input
              type="number"
              placeholder="60"
              value={formData.vitalSigns?.bb || ''}
              onChange={(e) => handleChange('vital.bb', e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">TB (Tinggi Badan) cm</label>
            <Input
              type="number"
              placeholder="160"
              value={formData.vitalSigns?.tb || ''}
              onChange={(e) => handleChange('vital.tb', e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Suhu (°C)</label>
            <Input
              type="number"
              step="0.1"
              placeholder="36.5"
              value={formData.vitalSigns?.suhu || ''}
              onChange={(e) => handleChange('vital.suhu', e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">LILA (cm)</label>
            <Input
              type="number"
              placeholder="25"
              value={formData.vitalSigns?.lila || ''}
              onChange={(e) => handleChange('vital.lila', e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">RR (Respirasi)</label>
            <Input
              type="number"
              placeholder="20"
              value={formData.vitalSigns?.rr || ''}
              onChange={(e) => handleChange('vital.rr', e.target.value)}
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">HR (Denyut Jantung)</label>
            <Input
              type="number"
              placeholder="80"
              value={formData.vitalSigns?.hr || ''}
              onChange={(e) => handleChange('vital.hr', e.target.value)}
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 pt-4 border-t border-border">
          <div>
            <label className="text-sm font-medium mb-1 block">Bidan Jaga</label>
            <Input
              value={formData.bidanJaga || 'Bd. Styvie S.Keb'}
              disabled
              className="bg-muted"
            />
          </div>
          <div>
            <label className="text-sm font-medium mb-1 block">Perawat Jaga</label>
            <Input
              placeholder="Nama perawat"
              value={formData.perawatJaga || ''}
              onChange={(e) => handleChange('perawatJaga', e.target.value)}
            />
          </div>
        </div>

        <div>
          <label className="text-sm font-medium mb-2 block">Keluhan Utama</label>
          <Textarea
            placeholder="Uraikan keluhan pasien..."
            value={formData.keluhan || ''}
            onChange={(e) => handleChange('keluhan', e.target.value)}
            className="min-h-[120px]"
          />
        </div>

        <div className="flex gap-3 justify-end pt-6 border-t border-border">
          <Button variant="outline" onClick={onCancel}>
            Batal
          </Button>
          <Button onClick={() => onNext(formData)}>
            Selanjutnya
          </Button>
        </div>
      </div>
    </div>
  );
}
