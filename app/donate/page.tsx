import Link from 'next/link'

const options = [
  {
    title: 'Donasi Umum',
    description: 'Dukungan untuk kebutuhan operasional gereja, pelayanan jemaat, dan event rohani.',
    amount: 'Mulai Rp 50.000',
  },
  {
    title: 'Persembahan Khusus',
    description: 'Sumbangan untuk misi khusus, renovasi gereja, dan bantuan sosial komunitas.',
    amount: 'Mulai Rp 100.000',
  },
  {
    title: 'Dukung Pelayanan',
    description: 'Berikan dukungan kepada tim worship, doa, multimedia, dan pelayanan anak-anak.',
    amount: 'Mulai Rp 75.000',
  },
]

export default function DonatePage() {
  return (
    <section className="container">
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Donasi Gereja</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Bantu Pelayanan & Misi Gereja</h1>
          <p className="mt-4 text-slate-600">Setiap dukungan membawa dampak bagi pelayanan anak, pemuda, doa, dan persekutuan keluarga di GBI God&apos;s Grace.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {options.map((option) => (
            <div key={option.title} className="card">
              <p className="text-sm uppercase tracking-[0.2em] text-accent">{option.title}</p>
              <h2 className="mt-4 text-2xl font-semibold text-primary">{option.amount}</h2>
              <p className="mt-4 text-slate-600">{option.description}</p>
              <Link href="/contact" className="btn btn-primary mt-6 inline-flex">
                Donasi Sekarang
              </Link>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] bg-primary/5 p-10 text-slate-700 shadow-sm">
          <h2 className="text-3xl font-semibold text-primary">Informasi Transfer</h2>
          <p className="mt-4 text-slate-600">Silakan hubungi tim kami untuk detail rekening donasi atau pengaturan titipan persembahan langsung.</p>
          <p className="mt-6 text-slate-700">WA: +62 812-3456-7890</p>
          <p className="mt-2 text-slate-700">Email: donasi@gbigodsgrace.or.id</p>
        </div>
      </div>
    </section>
  )
}
