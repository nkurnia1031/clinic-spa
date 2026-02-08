'use client';

import { useState } from 'react';
import PatientSidebar from '@/components/rekam-medis/PatientSidebar';
import PatientDetail from '@/components/rekam-medis/PatientDetail';
import { Patient } from '@/types/patient';

const SAMPLE_PATIENTS: Patient[] = [
  {
    id: '1',
    bpjs: 'BP001',
    nik: '1234567890123456',
    nama: 'Ibu Siti Fatimah',
    umur: 28,
    pekerjaan: 'PNS',
    alamat: 'Jl. Merdeka No. 123',
    noHp: '08123456789',
    hpht: '2024-01-15',
    ttp: '2024-10-22',
    gpa: 'G2P1A0',
    lilaOrTb: '245cm / 160cm',
    rpd: 'Tidak ada riwayat penyakit',
    rpo: 'Alergi obat tertentu',
    namaSuami: 'Edi Hermawan',
    pekerjaanSuami: 'Karyawan Swasta',
    examinations: [],
  },
  {
    id: '2',
    bpjs: 'BP002',
    nik: '9876543210987654',
    nama: 'Ny. Rina Wijaya',
    umur: 32,
    pekerjaan: 'Pedagang',
    alamat: 'Jl. Ahmad Yani No. 456',
    noHp: '08987654321',
    hpht: '2023-12-10',
    ttp: '2024-09-17',
    gpa: 'G3P2A0',
    lilaOrTb: '250cm / 162cm',
    rpd: 'Tekanan darah tinggi',
    rpo: 'Alergi penisilin',
    namaSuami: 'Budi Santoso',
    pekerjaanSuami: 'Tani',
    examinations: [],
  },
];

export default function RekamMedisPage() {
  const [patients, setPatients] = useState<Patient[]>(SAMPLE_PATIENTS);
  const [selectedPatientId, setSelectedPatientId] = useState<string>('1');
  const [showNewPatientForm, setShowNewPatientForm] = useState(false);

  const selectedPatient = patients.find(p => p.id === selectedPatientId);

  return (
    <div className="flex h-full max-h-full overflow-hidden">
      <PatientSidebar
        patients={patients}
        selectedPatientId={selectedPatientId}
        onSelectPatient={setSelectedPatientId}
        onAddPatient={() => setShowNewPatientForm(true)}
        onNewPatientClose={() => setShowNewPatientForm(false)}
        showNewPatientForm={showNewPatientForm}
        onPatientAdded={(newPatient) => {
          setPatients([...patients, newPatient]);
          setSelectedPatientId(newPatient.id);
          setShowNewPatientForm(false);
        }}
      />
      {selectedPatient && (
        <PatientDetail
          patient={selectedPatient}
          onUpdatePatient={(updated) => {
            setPatients(patients.map(p => p.id === updated.id ? updated : p));
          }}
        />
      )}
    </div>
  );
}
