import Link from 'next/link'

export default function ContactPage() {
  return (
    <section className="container py-16">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Kontak & Lokasi</p>
          <h1 className="text-4xl font-bold text-primary">Hubungi Kami</h1>
          <p className="text-slate-600">Alamat, Google Maps, nomor WA, email gereja, dan sosial media untuk memudahkan jemaat dan pengunjung baru.</p>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Alamat Lengkap</p>
            <p className="text-slate-600">Jl. DR Setia Budi No. 42, Ambon, Maluku</p>
          </div>

          <div className="space-y-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">WA & Email</p>
            <p className="text-slate-600">WA: +62 812-3456-7890</p>
            <p className="text-slate-600">Email: info@gbigodsgrace.or.id</p>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Sosial Media</p>
            <p className="mt-2 text-slate-600">Facebook: church.grace.940</p>
            <p className="mt-2 text-slate-600">Instagram: @gbigodsgrace</p>
          </div>
        </div>

        <div className="card bg-white p-10 shadow-sm">
          <p className="text-lg font-semibold text-primary">Form Kontak</p>
          <form className="mt-6 space-y-4">
            <div>
              <label className="block text-sm font-medium text-slate-700">Nama</label>
              <input type="text" className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-primary" placeholder="Nama Anda" />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700">Pesan</label>
              <textarea rows={5} className="mt-2 w-full rounded-3xl border border-slate-200 bg-slate-50 px-4 py-3 outline-none focus:border-primary" placeholder="Tulis pesan atau permohonan doa..." />
            </div>
            <button type="submit" className="btn btn-primary">
              Kirim Pesan
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
