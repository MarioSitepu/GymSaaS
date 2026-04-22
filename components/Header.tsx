"use client";

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { 
  Bell, 
  Search, 
  Menu,
  Activity
} from 'lucide-react';
import { GYM_ID } from '@/lib/constants';

export default function Header() {
  const pathname = usePathname();
  const [gymInfo, setGymInfo] = useState<any>(null);
  const [notifications, setNotifications] = useState<string[]>([]);

  useEffect(() => {
    fetch(`/api/gym/${GYM_ID}`)
      .then(res => res.json())
      .then(data => setGymInfo(data))
      .catch(err => console.error("Failed to fetch gym info", err));
  }, []);

  const tabNames: Record<string, string> = {
    '/': 'Dasbor',
    '/members': 'Anggota',
    '/register': 'Registrasi',
    '/scanner': 'Scanner',
    '/logs': 'Riwayat'
  };

  const activeTabName = tabNames[pathname] || pathname.slice(1);

  return (
    <header className="h-20 border-b border-[#222] bg-[#0a0a0a]/80 backdrop-blur-md flex items-center justify-between px-8 sticky top-0 z-40 ml-64 transition-all duration-300">
      <div className="flex items-center gap-4">
        <button className="p-2 hover:bg-[#222] rounded-lg transition-colors md:hidden">
          <Menu />
        </button>
        <h2 className="text-lg font-medium text-gray-400">
          {gymInfo?.name} / <span className="text-white capitalize">{activeTabName}</span>
        </h2>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative group hidden md:block">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
          <input 
            type="text" 
            placeholder="Cari anggota..." 
            className="bg-[#1a1a1a] border border-[#333] rounded-full py-2 pl-10 pr-4 text-sm focus:outline-none focus:border-neon-green transition-all w-64"
          />
        </div>
        <button className="relative p-2 hover:bg-[#222] rounded-full transition-colors">
          <Bell className="w-5 h-5 text-gray-400" />
          {notifications.length > 0 && (
            <span className="absolute top-2 right-2 w-2 h-2 bg-neon-green rounded-full shadow-[0_0_8px_#39FF14]"></span>
          )}
        </button>
        <div className="flex items-center gap-3 pl-6 border-l border-[#222]">
          <div className="text-right hidden sm:block">
            <p className="text-sm font-medium">Admin</p>
            <p className="text-xs text-gray-500">Super Admin</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-green to-blue-500 flex items-center justify-center font-bold text-black border-2 border-[#0a0a0a]">
            AU
          </div>
        </div>
      </div>
    </header>

  );
}
