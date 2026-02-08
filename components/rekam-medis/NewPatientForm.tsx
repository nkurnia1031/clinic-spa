'use client';

import React from "react"

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Patient } from '@/types/patient';
import { ChevronLeft } from 'lucide-react';

interface NewPatientFormProps {
  onClose: () => void;
  onPatientAdded: (patient: Patient) => void;
}

export default function NewPatientForm({ onClose, onPatientAdded }: NewPatientFormProps) {
  const [formData, setFormData] = useState({
    bpjs: '',
    nik: '',
    nama: '',
    umur: '',
    pekerjaan: '',
    alamat: '',
    noHp: '',
    hpht: '',
    ttp: '',
    gpa: '',
    lilaOrTb: '',
    rpd: '',
    rpo: '',
    namaSuami: '',
    pekerjaanSuami: '',
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newPatient: Patient = {
      id: Date.now().toString(),
      bpjs: formData.bpjs,
      nik: formData.nik,
      nama: formData.nama,
      umur: parseInt(formData.umur),
      pekerjaan: formData.pekerjaan,
      alamat: formData.alamat,
      noHp: formData.noHp,
      hpht: formData.hpht,
      ttp: formData.ttp,
      gpa: formData.gpa,
      lilaOrTb: formData.lilaOrTb,
      rpd: formData.rpd,
      rpo: formData.rpo,
      namaSuami: formData.namaSuami,
      pekerjaanSuami: formData.pekerjaanSuami,
      examinations: [],
    };
    onPatientAdded(newPatient);
  };

  return (
    <div className="w-1/4 min-w-[280px] max-w-[320px] border-r border-border bg-card flex flex-col h-full max-h-screen overflow-hidden">
      <div className="p-3 border-b border-border flex items-center gap-2 shrink-0">
        <button
          onClick={onClose}
          className="p-1 hover:bg-accent/20 rounded transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-bold">Pasien Baru</h2>
      </div>

      <div className="flex-1 overflow-y-auto">
        <form onSubmit={handleSubmit} className="p-3 space-y-3">
          <div>
            <label className="text-sm font-medium">No. BPJS</label>
            <Input
              name="bpjs"
              value={formData.bpjs}
              onChange={handleInputChange}
              placeholder="BPJS"
            />
          </div>
          <div>
            <label className="text-sm font-medium">NIK</label>
            <Input
              name="nik"
              value={formData.nik}
              onChange={handleInputChange}
              placeholder="NIK"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Nama</label>
            <Input
              name="nama"
              value={formData.nama}
              onChange={handleInputChange}
              placeholder="Nama Lengkap"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Umur</label>
            <Input
              name="umur"
              type="number"
              value={formData.umur}
              onChange={handleInputChange}
              placeholder="Umur"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Pekerjaan</label>
            <Input
              name="pekerjaan"
              value={formData.pekerjaan}
              onChange={handleInputChange}
              placeholder="Pekerjaan"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Alamat</label>
            <Input
              name="alamat"
              value={formData.alamat}
              onChange={handleInputChange}
              placeholder="Alamat"
            />
          </div>
          <div>
            <label className="text-sm font-medium">No. HP</label>
            <Input
              name="noHp"
              value={formData.noHp}
              onChange={handleInputChange}
              placeholder="No. HP"
            />
          </div>
          <div>
            <label className="text-sm font-medium">HPHT</label>
            <Input
              name="hpht"
              type="date"
              value={formData.hpht}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="text-sm font-medium">TTP</label>
            <Input
              name="ttp"
              type="date"
              value={formData.ttp}
              onChange={handleInputChange}
            />
          </div>
          <div>
            <label className="text-sm font-medium">GPA</label>
            <Input
              name="gpa"
              value={formData.gpa}
              onChange={handleInputChange}
              placeholder="G2P1A0"
            />
          </div>
          <div>
            <label className="text-sm font-medium">LILA/TB</label>
            <Input
              name="lilaOrTb"
              value={formData.lilaOrTb}
              onChange={handleInputChange}
              placeholder="245cm / 160cm"
            />
          </div>
          <div>
            <label className="text-sm font-medium">RPD</label>
            <Input
              name="rpd"
              value={formData.rpd}
              onChange={handleInputChange}
              placeholder="Riwayat Penyakit Dahulu"
            />
          </div>
          <div>
            <label className="text-sm font-medium">RPO</label>
            <Input
              name="rpo"
              value={formData.rpo}
              onChange={handleInputChange}
              placeholder="Riwayat Penyakit Obat/Alergi"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Nama Suami</label>
            <Input
              name="namaSuami"
              value={formData.namaSuami}
              onChange={handleInputChange}
              placeholder="Nama Suami"
            />
          </div>
          <div>
            <label className="text-sm font-medium">Pekerjaan Suami</label>
            <Input
              name="pekerjaanSuami"
              value={formData.pekerjaanSuami}
              onChange={handleInputChange}
              placeholder="Pekerjaan Suami"
            />
          </div>

          <div className="flex gap-2 pt-4">
            <Button variant="outline" onClick={onClose} className="flex-1 bg-transparent">
              Batal
            </Button>
            <Button type="submit" className="flex-1">
              Simpan
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
