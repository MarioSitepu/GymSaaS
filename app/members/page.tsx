"use client";

import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { format, parseISO } from 'date-fns';
import { GYM_ID } from '@/lib/constants';

interface Member {
  id: string;
  name: string;
  email: string;
  phone: string;
  gender: string;
  membership_start: string;
  membership_end: string;
  qr_code: string;
  status: string;
}

export default function MembersPage() {
  const [members, setMembers] = useState<Member[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`/api/gym/${GYM_ID}/members`)
      .then(res => res.json())
      .then(data => {
        setMembers(data);
        setLoading(false);
      })
      .catch(err => console.error(err));
  }, []);

  if (loading) return <div className="text-center py-20 text-gray-500 animate-pulse">Memindai database...</div>;

  return (
    <div className="bg-[#111] border border-[#222] rounded-3xl overflow-hidden">
      <div className="p-6 border-b border-[#222] flex items-center justify-between">
        <h3 className="text-lg font-bold">Direktori Anggota</h3>
        <div className="flex items-center gap-2">
          <button className="px-4 py-2 bg-[#222] hover:bg-[#333] text-sm rounded-xl transition-colors">Ekspor CSV</button>
          <button className="px-4 py-2 bg-neon-green text-black font-bold text-sm rounded-xl transition-all shadow-[0_0_15px_rgba(57,255,20,0.2)]">Tambah Baru</button>
        </div>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-[#0f0f0f] text-gray-500 text-xs uppercase tracking-widest">
              <th className="p-4 pl-8 border-b border-[#222]">Anggota</th>
              <th className="p-4 border-b border-[#222]">Kontak</th>
              <th className="p-4 border-b border-[#222]">Tgl Mulai</th>
              <th className="p-4 border-b border-[#222]">Berlaku Hingga</th>
              <th className="p-4 border-b border-[#222]">Status</th>
              <th className="p-4 pr-8 border-b border-[#222] text-right">Akses QR</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#222]">
            {members.length === 0 ? (
              <tr>
                <td colSpan={6} className="p-12 text-center text-gray-600 italic">Anggota tidak ditemukan. Siap untuk berkembang?</td>
              </tr>
            ) : members.map((member) => (
              <tr key={member.id} className="hover:bg-[#1a1a1a] transition-colors group">
                <td className="p-4 pl-8">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#222] rounded-full flex items-center justify-center font-bold text-neon-green border border-[#333]">
                      {member.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-sm font-medium group-hover:text-neon-green transition-colors">{member.name}</p>
                      <p className="text-xs text-gray-500 capitalize">{member.gender === 'male' ? 'Laki-laki' : member.gender === 'female' ? 'Perempuan' : 'Lainnya'}</p>
                    </div>
                  </div>
                </td>
                <td className="p-4">
                  <div className="space-y-0.5">
                    <p className="text-xs font-medium text-gray-300">{member.email}</p>
                    <p className="text-[10px] text-gray-500">{member.phone}</p>
                  </div>
                </td>
                <td className="p-4 text-xs text-gray-400 font-mono italic">
                  {format(parseISO(member.membership_start), 'dd MMM yyyy')}
                </td>
                <td className="p-4 text-xs text-gray-300 font-mono">
                  {format(parseISO(member.membership_end), 'dd MMM yyyy')}
                </td>
                <td className="p-4">
                  <span className={`text-[10px] uppercase font-bold px-2 py-0.5 rounded-full border ${
                    member.status === 'active' 
                    ? 'bg-neon-green/10 text-neon-green border-neon-green/20' 
                    : 'bg-red-500/10 text-red-500 border-red-500/20'
                  }`}>
                    {member.status === 'active' ? 'Aktif' : 'Nonaktif'}
                  </span>
                </td>
                <td className="p-4 pr-8 text-right">
                  <div className="p-2 inline-block bg-white rounded-lg shadow-sm">
                    <QRCodeSVG value={member.qr_code} size={32} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

