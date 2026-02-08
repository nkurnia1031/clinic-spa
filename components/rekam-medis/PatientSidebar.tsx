'use client';

import { useState } from 'react';
import { Search, Plus } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Patient } from '@/types/patient';
import NewPatientForm from './NewPatientForm';

interface PatientSidebarProps {
  patients: Patient[];
  selectedPatientId: string;
  onSelectPatient: (id: string) => void;
  onAddPatient: () => void;
  onNewPatientClose: () => void;
  showNewPatientForm: boolean;
  onPatientAdded: (patient: Patient) => void;
}

export default function PatientSidebar({
  patients,
  selectedPatientId,
  onSelectPatient,
  onAddPatient,
  onNewPatientClose,
  showNewPatientForm,
  onPatientAdded,
}: PatientSidebarProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredPatients = patients.filter(p =>
    p.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
    p.nik.includes(searchQuery)
  );

  if (showNewPatientForm) {
    return <NewPatientForm onClose={onNewPatientClose} onPatientAdded={onPatientAdded} />;
  }

  return (
    <div className="w-1/4 min-w-[280px] max-w-[320px] border-r border-border bg-card flex flex-col h-full max-h-screen overflow-hidden">
      <div className="p-3 border-b border-border shrink-0">
        <div className="relative">
          <Search className="absolute left-3 top-2.5 w-4 h-4 text-muted-foreground" />
          <Input
            placeholder="Cari nama atau NIK..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-9"
          />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <div className="p-2 space-y-1">
          {filteredPatients.map(patient => (
            <button
              key={patient.id}
              onClick={() => onSelectPatient(patient.id)}
              className={`w-full text-left px-3 py-2 rounded transition-colors ${
                selectedPatientId === patient.id
                  ? 'bg-primary text-primary-foreground'
                  : 'hover:bg-accent/20'
              }`}
            >
              <div className="font-medium text-sm">{patient.nama}</div>
              <div className={`text-xs ${selectedPatientId === patient.id ? 'text-primary-foreground/70' : 'text-muted-foreground'}`}>{patient.nik}</div>
            </button>
          ))}
        </div>
      </div>

      <div className="p-3 border-t border-border shrink-0">
        <Button
          onClick={onAddPatient}
          className="w-full gap-2"
          size="sm"
        >
          <Plus className="w-4 h-4" />
          Tambah Pasien Baru
        </Button>
      </div>
    </div>
  );
}
