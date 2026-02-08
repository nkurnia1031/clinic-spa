'use client';

import { Patient } from '@/types/patient';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';

interface PrintCardProps {
  patient: Patient;
  onClose: () => void;
}

export default function PrintCard({ patient, onClose }: PrintCardProps) {
  const handlePrint = () => {
    window.print();
  };

  // Generate empty rows for aesthetic consistency
  const emptyRows = Math.max(0, 8 - patient.examinations.length);

  return (
    <div className="flex-1 flex flex-col h-full max-h-screen overflow-hidden">
      <div className="p-3 bg-card border-b border-border flex items-center justify-between print:hidden shrink-0">
        <button
          onClick={onClose}
          className="p-1 hover:bg-accent/20 rounded transition-colors"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>
        <h2 className="font-bold">Cetak Kartu Rekam Medis</h2>
        <Button onClick={handlePrint} size="sm">
          Cetak
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto p-6 bg-muted/50">
        {/* A4 Print Card */}
        <div 
          className="mx-auto bg-white shadow-lg print:shadow-none" 
          style={{ width: '210mm', minHeight: '297mm', padding: '10mm' }}
        >
          {/* Blue Header */}
          <div className="bg-blue-600 text-white p-4 mb-4">
            <div className="text-center">
              <h1 className="text-xl font-bold">KARTU REKAM MEDIS</h1>
              <h2 className="text-lg font-semibold">KLINIK Bd. Styvie S.Keb</h2>
              <p className="text-sm mt-1">Jl. Swadaya, Bundaran Dumai-Riau</p>
            </div>
          </div>

          {/* Biodata Section - 2 Column */}
          <div className="border-2 border-blue-600 mb-4">
            <div className="bg-blue-600 text-white px-3 py-1">
              <h3 className="font-bold text-sm">BIODATA PASIEN</h3>
            </div>
            <div className="p-3 grid grid-cols-2 gap-x-6 gap-y-1 text-sm">
              <div className="flex">
                <span className="w-28 text-gray-600">Nama</span>
                <span>: <strong>{patient.nama}</strong></span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">No. BPJS</span>
                <span>: {patient.bpjs}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">NIK</span>
                <span>: {patient.nik}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">Umur</span>
                <span>: {patient.umur} tahun</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">Pekerjaan</span>
                <span>: {patient.pekerjaan}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">No. HP</span>
                <span>: {patient.noHp}</span>
              </div>
              <div className="flex col-span-2">
                <span className="w-28 text-gray-600">Alamat</span>
                <span>: {patient.alamat}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">HPHT</span>
                <span>: {patient.hpht}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">TTP</span>
                <span>: {patient.ttp}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">GPA</span>
                <span>: {patient.gpa}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">LILA/TB</span>
                <span>: {patient.lilaOrTb}</span>
              </div>
              <div className="flex col-span-2">
                <span className="w-28 text-gray-600">RPD</span>
                <span>: {patient.rpd}</span>
              </div>
              <div className="flex col-span-2">
                <span className="w-28 text-gray-600">RPO</span>
                <span>: {patient.rpo}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">Nama Suami</span>
                <span>: {patient.namaSuami}</span>
              </div>
              <div className="flex">
                <span className="w-28 text-gray-600">Pekerjaan Suami</span>
                <span>: {patient.pekerjaanSuami}</span>
              </div>
            </div>
          </div>

          {/* History Table */}
          <div className="border-2 border-blue-600">
            <div className="bg-blue-600 text-white px-3 py-1">
              <h3 className="font-bold text-sm">RIWAYAT PEMERIKSAAN</h3>
            </div>
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-blue-100">
                  <th className="border border-blue-300 px-2 py-2 text-left w-[80px]">Tanggal</th>
                  <th className="border border-blue-300 px-2 py-2 text-center w-[50px]">BB</th>
                  <th className="border border-blue-300 px-2 py-2 text-center w-[60px]">TD</th>
                  <th className="border border-blue-300 px-2 py-2 text-left">Pemeriksaan (S-O-A)</th>
                  <th className="border border-blue-300 px-2 py-2 text-left w-[150px]">Terapi (P)</th>
                </tr>
              </thead>
              <tbody>
                {patient.examinations.map((exam) => (
                  <tr key={exam.id}>
                    <td className="border border-blue-300 px-2 py-2 align-top">{exam.date}</td>
                    <td className="border border-blue-300 px-2 py-2 text-center align-top">{exam.vitalSigns.bb}</td>
                    <td className="border border-blue-300 px-2 py-2 text-center align-top">{exam.vitalSigns.td}</td>
                    <td className="border border-blue-300 px-2 py-2 align-top">
                      <div className="space-y-1">
                        <p><strong>S:</strong> {exam.keluhan}</p>
                        {exam.diagnosa.length > 0 && (
                          <p><strong>O/A:</strong> {exam.diagnosa.map(d => d.deskripsi).join(', ')}</p>
                        )}
                      </div>
                    </td>
                    <td className="border border-blue-300 px-2 py-2 align-top">
                      {exam.resep.length > 0 ? (
                        <ul className="list-disc list-inside">
                          {exam.resep.map(r => (
                            <li key={r.id}>{r.obat} {r.dosis}</li>
                          ))}
                        </ul>
                      ) : (
                        exam.tindakan.length > 0 ? exam.tindakan.map(t => t.deskripsi).join(', ') : '-'
                      )}
                    </td>
                  </tr>
                ))}
                {/* Empty rows for aesthetic */}
                {Array.from({ length: emptyRows }).map((_, idx) => (
                  <tr key={`empty-${idx}`}>
                    <td className="border border-blue-300 px-2 py-3">&nbsp;</td>
                    <td className="border border-blue-300 px-2 py-3">&nbsp;</td>
                    <td className="border border-blue-300 px-2 py-3">&nbsp;</td>
                    <td className="border border-blue-300 px-2 py-3">&nbsp;</td>
                    <td className="border border-blue-300 px-2 py-3">&nbsp;</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Footer */}
          <div className="mt-4 text-center text-xs text-gray-500">
            <p>Kartu ini wajib dibawa setiap kali kunjungan ke klinik</p>
          </div>
        </div>
      </div>

      {/* Print Styles */}
      <style jsx global>{`
        @media print {
          body * {
            visibility: hidden;
          }
          .print\\:hidden {
            display: none !important;
          }
          [class*="mx-auto bg-white"],
          [class*="mx-auto bg-white"] * {
            visibility: visible;
          }
          [class*="mx-auto bg-white"] {
            position: absolute;
            left: 0;
            top: 0;
            width: 210mm;
            min-height: 297mm;
            margin: 0;
            padding: 10mm;
          }
        }
      `}</style>
    </div>
  );
}
