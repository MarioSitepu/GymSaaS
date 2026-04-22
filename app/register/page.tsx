"use client";

import { useState, type FormEvent } from 'react';
import { useRouter } from 'next/navigation';
import { 
  CheckCircle2,
  CreditCard,
} from 'lucide-react';
import { GYM_ID } from '@/lib/constants';

export default function RegisterPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    gender: 'male',
    startDate: new Date().toISOString().split('T')[0],
    months: '1'
  });

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`/api/gym/${GYM_ID}/members`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        router.push('/members');
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#111] border border-[#222] p-8 rounded-3xl shadow-2xl">
      <div className="mb-8">
        <h3 className="text-2xl font-bold tracking-tight">Tambah Anggota</h3>
        <p className="text-gray-500 text-sm">Isi detail di bawah untuk membuat keanggotaan dan akses QR.</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Nama Lengkap</label>
            <input 
              required
              type="text" 
              className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl p-3 focus:outline-none focus:border-neon-green transition-all"
              placeholder="cth. Budi Santoso"
              value={formData.name}
              onChange={e => setFormData({ ...formData, name: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Jenis Kelamin</label>
            <select 
              className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl p-3 focus:outline-none focus:border-neon-green transition-all"
              value={formData.gender}
              onChange={e => setFormData({ ...formData, gender: e.target.value })}
            >
              <option value="male">Laki-laki</option>
              <option value="female">Perempuan</option>
              <option value="other">Lainnya</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Alamat Email</label>
            <input 
              required
              type="email" 
              className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl p-3 focus:outline-none focus:border-neon-green transition-all"
              placeholder="budi@example.com"
              value={formData.email}
              onChange={e => setFormData({ ...formData, email: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Nomor Telepon</label>
            <input 
              required
              type="tel" 
              className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl p-3 focus:outline-none focus:border-neon-green transition-all"
              placeholder="08123456789"
              value={formData.phone}
              onChange={e => setFormData({ ...formData, phone: e.target.value })}
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-4 border-b border-[#222]">
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Tanggal Mulai</label>
            <input 
              required
              type="date" 
              className="w-full bg-[#1a1a1a] border border-[#333] rounded-xl p-3 focus:outline-none focus:border-neon-green transition-all"
              value={formData.startDate}
              onChange={e => setFormData({ ...formData, startDate: e.target.value })}
            />
          </div>
          <div className="space-y-2">
            <label className="text-xs font-bold text-gray-500 uppercase tracking-widest">Paket (Bulan)</label>
            <div className="flex gap-2">
              {['1', '3', '6', '12'].map(m => (
                <button
                  key={m}
                  type="button"
                  onClick={() => setFormData({ ...formData, months: m })}
                  className={`flex-1 py-3 rounded-xl border transition-all text-sm font-bold ${formData.months === m ? 'bg-neon-green text-black border-neon-green' : 'bg-[#1a1a1a] border-[#333] text-gray-500 hover:border-[#444]'}`}
                >
                  {m}B
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-neon-green/5 border border-neon-green/10 p-4 rounded-2xl flex items-start gap-4">
          <div className="p-2 bg-neon-green/20 rounded-lg">
            <CreditCard className="w-5 h-5 text-neon-green" />
          </div>
          <div>
            <p className="text-sm font-bold text-neon-green">Integrasi Pembayaran</p>
            <p className="text-xs text-gray-400 leading-relaxed mt-1">Pembayaran diproses saat pengiriman. Ini akan membuat profil penagihan berulang untuk anggota.</p>
          </div>
        </div>

        <button 
          disabled={loading}
          type="submit"
          className="w-full bg-neon-green text-black py-4 rounded-xl font-bold text-lg shadow-[0_10px_30px_rgba(57,255,20,0.2)] hover:shadow-[0_10px_40px_rgba(57,255,20,0.4)] transition-all flex items-center justify-center gap-2 disabled:opacity-50"
        >
          {loading ? 'Memproses...' : (
            <>
              <CheckCircle2 className="w-5 h-5" />
              Selesaikan Registrasi & Buat QR
            </>
          )}
        </button>
      </form>
    </div>
  );
}

