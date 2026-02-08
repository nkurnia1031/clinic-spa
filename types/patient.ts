export interface Examination {
  id: string;
  date: string;
  vitalSigns: {
    td: string;
    bb: string;
    tb: string;
    suhu: string;
    lila: string;
    rr: string;
    hr: string;
  };
  bidanJaga: string;
  perawatJaga: string;
  keluhan: string;
  diagnosa: DiagnosaEntry[];
  tindakan: DiagnosaEntry[];
  resep: PrescriptionEntry[];
}

export interface DiagnosaEntry {
  id: string;
  deskripsi: string;
}

export interface PrescriptionEntry {
  id: string;
  obat: string;
  dosis: string;
  jumlah: string;
  aturan: string;
}

export interface Patient {
  id: string;
  bpjs: string;
  nik: string;
  nama: string;
  umur: number;
  pekerjaan: string;
  alamat: string;
  noHp: string;
  hpht: string;
  ttp: string;
  gpa: string;
  lilaOrTb: string;
  rpd: string;
  rpo: string;
  namaSuami: string;
  pekerjaanSuami: string;
  examinations: Examination[];
}
