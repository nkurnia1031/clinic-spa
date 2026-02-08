'use client';

import { useState } from 'react';
import { Patient, Examination } from '@/types/patient';
import ExaminationStep1 from './examination-steps/ExaminationStep1';
import ExaminationStep2 from './examination-steps/ExaminationStep2';
import ExaminationStep3 from './examination-steps/ExaminationStep3';

interface ExaminationFlowProps {
  patient: Patient;
  onComplete: (updatedPatient: Patient) => void;
  onCancel: () => void;
}

export default function ExaminationFlow({ patient, onComplete, onCancel }: ExaminationFlowProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [examinationData, setExaminationData] = useState<Partial<Examination>>({
    id: Date.now().toString(),
    date: new Date().toISOString().split('T')[0],
    vitalSigns: {
      td: '',
      bb: '',
      tb: '',
      suhu: '',
      lila: '',
      rr: '',
      hr: '',
    },
    bidanJaga: 'Bd. Styvie S.Keb',
    perawatJaga: '',
    keluhan: '',
    diagnosa: [],
    tindakan: [],
    resep: [],
  });

  const handleStep1Complete = (data: Partial<Examination>) => {
    setExaminationData(prev => ({ ...prev, ...data }));
    setCurrentStep(2);
  };

  const handleStep2Complete = (data: Partial<Examination>) => {
    setExaminationData(prev => ({
      ...prev,
      diagnosa: data.diagnosa,
      tindakan: data.tindakan,
    }));
    setCurrentStep(3);
  };

  const handleStep3Complete = (data: Partial<Examination>) => {
    const completeExamination = {
      ...examinationData,
      ...data,
    } as Examination;

    const updatedPatient = {
      ...patient,
      examinations: [...patient.examinations, completeExamination],
    };

    onComplete(updatedPatient);
  };

  return (
    <div className="flex-1 flex flex-col h-full max-h-screen overflow-hidden">
      <div className="p-3 bg-card border-b border-border shrink-0">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold">Pemeriksaan Baru - {patient.nama}</h2>
          <div className="flex gap-1">
            {[1, 2, 3].map(step => (
              <div
                key={step}
                className={`px-3 py-1 rounded text-sm font-medium ${
                  step === currentStep
                    ? 'bg-primary text-primary-foreground'
                    : step < currentStep
                      ? 'bg-primary/20 text-primary'
                      : 'bg-muted text-muted-foreground'
                }`}
              >
                {step}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto">
        {currentStep === 1 && (
          <ExaminationStep1
            data={examinationData}
            onNext={handleStep1Complete}
            onCancel={onCancel}
          />
        )}
        {currentStep === 2 && (
          <ExaminationStep2
            data={examinationData}
            onNext={handleStep2Complete}
            onBack={() => setCurrentStep(1)}
            onCancel={onCancel}
          />
        )}
        {currentStep === 3 && (
          <ExaminationStep3
            data={examinationData}
            onComplete={handleStep3Complete}
            onBack={() => setCurrentStep(2)}
            onCancel={onCancel}
          />
        )}
      </div>
    </div>
  );
}
