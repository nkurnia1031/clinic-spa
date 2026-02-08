'use client';

import { Button } from '@/components/ui/button';

interface NavbarProps {
  activePage: 'rekam-medis' | 'stok-obat';
  setActivePage: (page: 'rekam-medis' | 'stok-obat') => void;
}

export default function Navbar({ activePage, setActivePage }: NavbarProps) {
  return (
    <nav className="bg-primary text-primary-foreground px-4 py-2 flex items-center border-b border-border shadow-sm">
      <div className="flex items-center gap-1">
        <Button
          variant="ghost"
          onClick={() => setActivePage('rekam-medis')}
          className={`text-sm px-3 py-1 h-auto rounded-sm ${
            activePage === 'rekam-medis' 
              ? 'bg-primary-foreground/20 text-primary-foreground' 
              : 'text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground'
          }`}
        >
          Rekam Medis
        </Button>
        <Button
          variant="ghost"
          onClick={() => setActivePage('stok-obat')}
          className={`text-sm px-3 py-1 h-auto rounded-sm ${
            activePage === 'stok-obat' 
              ? 'bg-primary-foreground/20 text-primary-foreground' 
              : 'text-primary-foreground/80 hover:bg-primary-foreground/10 hover:text-primary-foreground'
          }`}
        >
          Stok Obat
        </Button>
      </div>
      <div className="ml-auto text-sm font-medium">Bd. Styvie S.Keb</div>
    </nav>
  );
}
