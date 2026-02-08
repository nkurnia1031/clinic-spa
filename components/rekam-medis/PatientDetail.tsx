'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Patient, Examination } from '@/types/patient';
import { Printer, Eye } from 'lucide-react';
import ExaminationFlow from './ExaminationFlow';
import PrintCard from './PrintCard';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface PatientDetailProps {
  patient: Patient;
  onUpdatePatient: (patient: Patient) => void;
}

export default function PatientDetail({ patient, onUpdatePatient }: PatientDetailProps) {
  const [showExamination, setShowExamination] = useState(false);
  const [showPrintCard, setShowPrintCard] = useState(false);
  const [selectedExam, setSelectedExam] = useState<Examination | null>(null);

  const handleExaminationComplete = (updatedPatient: Patient) => {
    onUpdatePatient(updatedPatient);
    setShowExamination(false);
  };

  if (showExamination) {
    return (
      <ExaminationFlow
        patient={patient}
        onComplete={handleExaminationComplete}
        onCancel={() => setShowExamination(false)}
      />
    );
  }

  if (showPrintCard) {
    return (
      <PrintCard
        patient={patient}
        onClose={() => setShowPrintCard(false)}
      />
    );
  }

  return (
    <div className="flex-1 flex flex-col h-full max-h-screen overflow-hidden">
      {/* Header */}
      <div className="p-4 border-b border-border bg-card shrink-0">
        <div className="flex items-start justify-between">
          <div>
            <h1 className="text-2xl font-bold text-foreground">{patient.nama}</h1>
            <p className="text-sm text-muted-foreground mt-0.5">NIK: {patient.nik}</p>
          </div>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowExamination(true)}
              className="bg-primary hover:bg-primary/90"
              size="sm"
            >
              Periksa Baru
            </Button>
            <Button
              variant="outline"
              onClick={() => setShowPrintCard(true)}
              className="gap-2"
              size="sm"
            >
              <Printer className="w-4 h-4" />
              Cetak Kartu
            </Button>
          </div>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {/* Patient Info Card */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Data Pasien</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-x-6 gap-y-3 text-sm">
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">No. BPJS</span>
                <span className="font-medium">: {patient.bpjs}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">NIK</span>
                <span className="font-medium">: {patient.nik}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">Umur</span>
                <span className="font-medium">: {patient.umur} tahun</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">Pekerjaan</span>
                <span className="font-medium">: {patient.pekerjaan}</span>
              </div>
              <div className="flex col-span-2">
                <span className="text-muted-foreground w-24 shrink-0">Alamat</span>
                <span className="font-medium">: {patient.alamat}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">No. HP</span>
                <span className="font-medium">: {patient.noHp}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">HPHT</span>
                <span className="font-medium">: {patient.hpht}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">TTP</span>
                <span className="font-medium">: {patient.ttp}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">GPA</span>
                <span className="font-medium">: {patient.gpa}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">LILA/TB</span>
                <span className="font-medium">: {patient.lilaOrTb}</span>
              </div>
              <div className="flex col-span-2">
                <span className="text-muted-foreground w-24 shrink-0">RPD</span>
                <span className="font-medium">: {patient.rpd}</span>
              </div>
              <div className="flex col-span-2">
                <span className="text-muted-foreground w-24 shrink-0">RPO</span>
                <span className="font-medium">: {patient.rpo}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">Nama Suami</span>
                <span className="font-medium">: {patient.namaSuami}</span>
              </div>
              <div className="flex">
                <span className="text-muted-foreground w-24 shrink-0">Pekerjaan</span>
                <span className="font-medium">: {patient.pekerjaanSuami}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* History Table */}
        <Card>
          <CardHeader className="pb-3">
            <CardTitle className="text-base">Riwayat Pemeriksaan</CardTitle>
          </CardHeader>
          <CardContent>
            {patient.examinations.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-6">Belum ada riwayat pemeriksaan</p>
            ) : (
              <div className="border rounded-md">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="w-[100px]">Tanggal</TableHead>
                      <TableHead className="w-[80px]">BB</TableHead>
                      <TableHead className="w-[80px]">TD</TableHead>
                      <TableHead>Keluhan</TableHead>
                      <TableHead className="w-[100px] text-center">Aksi</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {patient.examinations.map((exam) => (
                      <TableRow key={exam.id}>
                        <TableCell className="font-medium">{exam.date}</TableCell>
                        <TableCell>{exam.vitalSigns.bb} kg</TableCell>
                        <TableCell>{exam.vitalSigns.td}</TableCell>
                        <TableCell className="max-w-[200px] truncate">{exam.keluhan}</TableCell>
                        <TableCell className="text-center">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedExam(exam)}
                            className="h-8 px-2"
                          >
                            <Eye className="w-4 h-4 mr-1" />
                            Detail
                          </Button>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* View Detail Modal */}
      <Dialog open={!!selectedExam} onOpenChange={() => setSelectedExam(null)}>
        <DialogContent className="max-w-2xl max-h-[80vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Detail Pemeriksaan - {selectedExam?.date}</DialogTitle>
          </DialogHeader>
          {selectedExam && (
            <div className="space-y-4">
              {/* Vital Signs */}
              <div>
                <h4 className="font-semibold text-sm mb-2 text-primary">Tanda Vital</h4>
                <div className="grid grid-cols-4 gap-3 text-sm bg-muted/50 p-3 rounded">
                  <div>
                    <span className="text-muted-foreground">TD:</span> <span className="font-medium">{selectedExam.vitalSigns.td}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">BB:</span> <span className="font-medium">{selectedExam.vitalSigns.bb} kg</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">TB:</span> <span className="font-medium">{selectedExam.vitalSigns.tb} cm</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">Suhu:</span> <span className="font-medium">{selectedExam.vitalSigns.suhu}°C</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">LILA:</span> <span className="font-medium">{selectedExam.vitalSigns.lila} cm</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">RR:</span> <span className="font-medium">{selectedExam.vitalSigns.rr}</span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">HR:</span> <span className="font-medium">{selectedExam.vitalSigns.hr}</span>
                  </div>
                </div>
              </div>

              {/* Keluhan (S) */}
              <div>
                <h4 className="font-semibold text-sm mb-2 text-primary">S - Subjektif (Keluhan)</h4>
                <p className="text-sm bg-muted/50 p-3 rounded">{selectedExam.keluhan || '-'}</p>
              </div>

              {/* Diagnosa (O & A) */}
              <div>
                <h4 className="font-semibold text-sm mb-2 text-primary">O & A - Objektif & Assessment (Diagnosa)</h4>
                {selectedExam.diagnosa.length === 0 ? (
                  <p className="text-sm text-muted-foreground">-</p>
                ) : (
                  <ul className="text-sm bg-muted/50 p-3 rounded space-y-1">
                    {selectedExam.diagnosa.map((d) => (
                      <li key={d.id}>- {d.deskripsi}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Tindakan */}
              <div>
                <h4 className="font-semibold text-sm mb-2 text-primary">Tindakan</h4>
                {selectedExam.tindakan.length === 0 ? (
                  <p className="text-sm text-muted-foreground">-</p>
                ) : (
                  <ul className="text-sm bg-muted/50 p-3 rounded space-y-1">
                    {selectedExam.tindakan.map((t) => (
                      <li key={t.id}>- {t.deskripsi}</li>
                    ))}
                  </ul>
                )}
              </div>

              {/* Resep (P) */}
              <div>
                <h4 className="font-semibold text-sm mb-2 text-primary">P - Planning (Resep Obat)</h4>
                {selectedExam.resep.length === 0 ? (
                  <p className="text-sm text-muted-foreground">-</p>
                ) : (
                  <div className="border rounded">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Obat</TableHead>
                          <TableHead>Dosis</TableHead>
                          <TableHead>Jumlah</TableHead>
                          <TableHead>Aturan Pakai</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {selectedExam.resep.map((r) => (
                          <TableRow key={r.id}>
                            <TableCell>{r.obat}</TableCell>
                            <TableCell>{r.dosis}</TableCell>
                            <TableCell>{r.jumlah}</TableCell>
                            <TableCell>{r.aturan}</TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>
                )}
              </div>

              {/* Petugas */}
              <div className="pt-2 border-t text-sm">
                <span className="text-muted-foreground">Bidan Jaga:</span> <span className="font-medium">{selectedExam.bidanJaga}</span>
                {selectedExam.perawatJaga && (
                  <>
                    <span className="mx-2">|</span>
                    <span className="text-muted-foreground">Perawat:</span> <span className="font-medium">{selectedExam.perawatJaga}</span>
                  </>
                )}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
