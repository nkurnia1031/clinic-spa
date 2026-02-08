'use client';

import { useState } from 'react';
import Navbar from '@/components/Navbar';
import RekamMedisPage from '@/components/pages/RekamMedisPage';
import StokObatPage from '@/components/pages/StokObatPage';

export default function App() {
  const [activePage, setActivePage] = useState<'rekam-medis' | 'stok-obat'>('rekam-medis');

  return (
    <div className="flex flex-col h-screen bg-background">
      <Navbar activePage={activePage} setActivePage={setActivePage} />
      <main className="flex-1 overflow-hidden">
        {activePage === 'rekam-medis' && <RekamMedisPage />}
        {activePage === 'stok-obat' && <StokObatPage />}
      </main>
    </div>
  );
}
