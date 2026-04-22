"use client";

import { useState, useEffect } from 'react';
import { 
  Users, 
  Activity, 
  CheckCircle2,
} from 'lucide-react';
import { 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { format, parseISO } from 'date-fns';
import { GYM_ID } from '@/lib/constants';

interface Stats {
  totalMembers: number;
  activeMembers: number;
  checkinsToday: number;
  dailyStats: { date: string; count: number }[];
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    fetch(`/api/gym/${GYM_ID}/stats`)
      .then(res => res.json())
      .then(data => setStats(data))
      .catch(err => console.error("Failed to fetch stats", err));
  }, []);

  if (!stats) return <div className="flex items-center justify-center h-64 text-gray-500">Memuat data...</div>;

  return (
    <div className="space-y-8">
      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          icon={<Users className="w-6 h-6 text-neon-green" />}
          label="Total Anggota"
          value={stats.totalMembers.toString()}
          trend="+12% dari bulan lalu"
        />
        <StatCard 
          icon={<Activity className="w-6 h-6 text-blue-400" />}
          label="Anggota Aktif"
          value={stats.activeMembers.toString()}
          trend="85% tingkat retensi"
        />
        <StatCard 
          icon={<CheckCircle2 className="w-6 h-6 text-purple-400" />}
          label="Kunjungan Hari Ini"
          value={stats.checkinsToday.toString()}
          trend="Jam sibuk: 16:00 - 19:00"
        />
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-[#111] border border-[#222] p-6 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold">Arus Kedatangan</h3>
              <p className="text-sm text-gray-500">Check-in dalam 7 hari terakhir</p>
            </div>
            <div className="flex items-center gap-2 text-xs text-neon-green bg-neon-green/10 px-3 py-1 rounded-full border border-neon-green/20">
              <Activity className="w-3 h-3" />
              Pembaruan Langsung
            </div>
          </div>
          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={stats.dailyStats}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#39FF14" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#222" vertical={false} />
                <XAxis dataKey="date" stroke="#555" fontSize={12} tickFormatter={(val) => format(parseISO(val), 'dd MMM')} />
                <YAxis stroke="#555" fontSize={12} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#111', border: '1px solid #333', borderRadius: '12px' }}
                  itemStyle={{ color: '#39FF14' }}
                />
                <Area type="monotone" dataKey="count" stroke="#39FF14" strokeWidth={3} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-[#111] border border-[#222] p-6 rounded-3xl">
          <div className="flex items-center justify-between mb-8">
            <h3 className="text-lg font-bold">Keanggotaan Akan Berakhir</h3>
            <button className="text-sm text-neon-green hover:underline">Lihat Semua</button>
          </div>
          <div className="space-y-4">
            <ExpirationItem name="John Doe" date="2026-04-25" status="Segera Berakhir" />
            <ExpirationItem name="Sarah Smith" date="2026-04-28" status="Segera Berakhir" />
            <ExpirationItem name="Mike Wilson" date="2026-04-20" status="Sudah Berakhir" isCritical />
            <ExpirationItem name="Emma Davis" date="2026-05-02" status="Mendekati Akhir" />
          </div>
        </div>
      </div>
    </div>
  );
}


function StatCard({ icon, label, value, trend }: any) {
  return (
    <div className="bg-[#111] border border-[#222] p-6 rounded-3xl hover:border-[#333] transition-all group">
      <div className="flex items-center gap-4 mb-4">
        <div className="p-3 bg-[#1a1a1a] rounded-2xl group-hover:bg-[#222] transition-colors">
          {icon}
        </div>
        <div>
          <p className="text-gray-500 text-sm font-medium">{label}</p>
          <h4 className="text-3xl font-bold mt-1 tracking-tight">{value}</h4>
        </div>
      </div>
      <p className="text-xs text-gray-600 font-medium">{trend}</p>
    </div>
  );
}

function ExpirationItem({ name, date, status, isCritical }: any) {
  return (
    <div className="flex items-center justify-between p-4 bg-[#1a1a1a] rounded-2xl">
      <div className="flex items-center gap-4">
        <div className={`w-2 h-2 rounded-full ${isCritical ? 'bg-red-500 shadow-[0_0_8px_red]' : 'bg-orange-500 shadow-[0_0_8px_orange]'}`}></div>
        <div>
          <p className="text-sm font-medium">{name}</p>
          <p className="text-xs text-gray-500 italic">{format(parseISO(date), 'MMM dd, yyyy')}</p>
        </div>
      </div>
      <span className={`text-[10px] uppercase tracking-widest font-bold px-2 py-1 rounded-md ${isCritical ? 'bg-red-500/10 text-red-500 border border-red-500/20' : 'bg-orange-500/10 text-orange-500 border border-orange-500/20'}`}>
        {status}
      </span>
    </div>
  );
}
