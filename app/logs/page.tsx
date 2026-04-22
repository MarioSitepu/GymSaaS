"use client";

import { useState, useEffect } from 'react';
import { format, parseISO } from 'date-fns';
import { GYM_ID } from '@/lib/constants';

export default function LogsPage() {
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/gym/${GYM_ID}/logs`)
      .then(res => res.json())
      .then(data => {
        setLogs(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="text-center py-20 text-gray-500 animate-pulse">Retrieving logs...</div>;

  return (
    <div className="bg-[#111] border border-[#222] rounded-3xl overflow-hidden">
      <div className="p-6 border-b border-[#222]">
        <h3 className="text-lg font-bold">Riwayat Akses</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0f0f0f] text-gray-500 text-xs uppercase tracking-widest">
              <th className="p-4 pl-8 border-b border-[#222]">Waktu</th>
              <th className="p-4 border-b border-[#222]">Anggota</th>
              <th className="p-4 border-b border-[#222]">Aksi</th>
              <th className="p-4 pr-8 border-b border-[#222] text-right">ID Referensi</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222]">
            {logs.length === 0 ? (
              <tr>
                <td colSpan={4} className="p-12 text-center text-gray-600">Belum ada aktivitas tercatat.</td>
              </tr>
            ) : logs.map((log) => (
              <tr key={log.id} className="hover:bg-[#1a1a1a] transition-colors">
                <td className="p-4 pl-8 text-xs text-gray-400 font-mono">
                  {format(parseISO(log.check_in_time), 'dd MMM, HH:mm:ss')}
                </td>
                <td className="p-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-[#222] flex items-center justify-center text-xs text-neon-green">
                      {log.name.charAt(0)}
                    </div>
                    <span className="text-sm font-medium">{log.name}</span>
                  </div>
                </td>
                <td className="p-4">
                  <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-2 py-0.5 rounded-full font-bold uppercase">
                    Pindai Masuk
                  </span>
                </td>

                <td className="p-4 pr-8 text-right text-[10px] text-gray-600 font-mono">
                  {log.id.slice(0, 8)}...
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
