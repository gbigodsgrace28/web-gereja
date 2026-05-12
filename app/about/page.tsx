import Link from 'next/link'

const values = [
  { title: 'Kasih', description: 'Kami melayani dengan hati yang terbuka dan sikap peduli kepada semua jemaat.' },
  { title: 'Iman', description: 'Setiap kegiatan didasari oleh kepercayaan kepada Tuhan dan kebenaran Firman-Nya.' },
  { title: 'Komunitas', description: 'Kami membangun hubungan yang saling mendukung dalam keluarga rohani.' },
]

const milestones = [
  { label: '1999', detail: 'Awal berdiri sebagai pelayanan kecil dengan keluarga-jemaat setia.' },
  { label: '2008', detail: 'Mengembangkan pelayanan anak, pemuda, dan doa bersama.' },
  { label: '2024', detail: 'Menjadi gereja modern dengan fokus digital dan pelayanan visual.' },
]

export default function AboutPage() {
  return (
    <main>
      <section className="container py-16">
        <div className="space-y-10">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Tentang Gereja</p>
            <h1 className="mt-4 text-4xl font-bold text-primary">Misi, Visi, dan Pelayanan Kami</h1>
            <p className="mt-4 text-slate-600">GBI God&apos;s Grace hadir sebagai keluarga rohani yang percaya bahwa setiap jemaat dipanggil untuk bertumbuh, melayani, dan menjadi berkat.</p>
          </div>

          <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="rounded-[2rem] bg-white p-10 shadow-sm">
              <h2 className="text-3xl font-semibold text-primary">Visi Kami</h2>
              <p className="mt-4 text-slate-600 leading-8">Menjadi gereja yang mendorong pertumbuhan iman, pelayanan tulus, dan dampak kasih dalam keluarga, pemuda, dan komunitas sekitar.</p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                {values.map((value) => (
                  <div key={value.title} className="rounded-3xl border border-slate-200 p-6">
                    <h3 className="text-xl font-semibold text-primary">{value.title}</h3>
                    <p className="mt-3 text-slate-600 leading-7">{value.description}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-primary/5 p-10 text-slate-700 shadow-sm">
              <h2 className="text-3xl font-semibold text-primary">Catatan Sejarah</h2>
              <p className="mt-4 text-slate-600 leading-8">Sejak awal, kami terus berkembang menjadi gereja yang memadukan pengajaran Alkitab, pelayanan doa, dan kreativitas digital untuk menjangkau lebih banyak jiwa.</p>

              <div className="mt-8 space-y-4">
                {milestones.map((milestone) => (
                  <div key={milestone.label} className="rounded-3xl bg-white p-5 shadow-sm">
                    <p className="text-3xl font-bold text-primary">{milestone.label}</p>
                    <p className="mt-2 text-slate-600">{milestone.detail}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="rounded-[2rem] bg-slate-950/95 p-10 text-white shadow-xl shadow-slate-950/20">
            <h2 className="text-3xl font-semibold">Bagaimana Anda Bisa Bergabung</h2>
            <p className="mt-4 text-slate-300 leading-8">Kunjungi halaman pelayanan, ikuti live streaming, daftar untuk event, atau kirim permohonan doa. Kami siap menyambut Anda.</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link href="/schedule" className="btn btn-primary">
                Lihat Jadwal
              </Link>
              <Link href="/contact" className="btn btn-outline">
                Hubungi Kami
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
