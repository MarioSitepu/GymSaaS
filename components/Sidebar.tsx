"use client";

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'motion/react';
import { 
  Users, 
  UserPlus, 
  QrCode, 
  LayoutDashboard, 
  History, 
  LogOut,
  Activity
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function Sidebar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(true);

  const navItems = [
    { icon: <LayoutDashboard />, label: "Dasbor", href: "/" },
    { icon: <Users />, label: "Anggota", href: "/members" },
    { icon: <UserPlus />, label: "Registrasi", href: "/register" },
    { icon: <QrCode />, label: "Scanner", href: "/scanner" },
    { icon: <History />, label: "Riwayat", href: "/logs" },
  ];

  return (
    <aside 
      className={cn(
        "fixed left-0 top-0 h-full bg-[#111111] border-r border-[#222] z-50 transition-all duration-300",
        isOpen ? 'w-64' : 'w-20'
      )}
    >
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-neon-green rounded-lg flex items-center justify-center">
          <Activity className="text-black w-5 h-5" />
        </div>
        {isOpen && (
          <motion.span 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="font-bold text-xl tracking-tight"
          >
            GymSaaS <span className="text-neon-green">2.0</span>
          </motion.span>
        )}
      </div>

      <nav className="mt-10 px-4 space-y-2">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          return (
            <Link 
              key={item.href}
              href={item.href}
              className={cn(
                "w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200 group",
                isActive 
                  ? 'bg-neon-green text-black font-bold shadow-[0_0_20px_rgba(57,255,20,0.3)]' 
                  : 'text-gray-400 hover:bg-[#222]'
              )}
            >
              <div className={cn(
                isActive ? 'text-black' : 'text-gray-500 group-hover:text-neon-green transition-colors'
              )}>
                {item.icon}
              </div>
              {isOpen && (
                <motion.span 
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="text-sm tracking-wide"
                >
                  {item.label}
                </motion.span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-8 w-full px-4">
        <button 
          className="w-full flex items-center gap-4 p-3 rounded-xl transition-all duration-200 text-gray-500 hover:text-red-400"
        >
          <LogOut />
          {isOpen && <span className="text-sm tracking-wide">Keluar</span>}
        </button>
      </div>
    </aside>
  );
}
