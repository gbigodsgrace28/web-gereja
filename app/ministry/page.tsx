const ministries = [
  { name: 'God&apos;s Grace Music', description: 'Pelayanan musik dan worship leader untuk ibadah yang berpusat pada Tuhan.' },
  { name: 'Multimedia', description: 'Tim kreatif untuk streaming, dokumentasi, dan konten digital gereja.' },
  { name: 'Usher & Welcome', description: 'Sambut jemaat dengan pelayanan hangat di pintu masuk dan gereja.' },
  { name: 'Prayer Team', description: 'Tim doa yang melayani jemaat dan menerima permohonan doa setiap hari.' },
]

export default function MinistryPage() {
  return (
    <section className="container">
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Pelayanan</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Komunitas & Ministry</h1>
          <p className="mt-4 text-slate-600">Pelajari pelayanan yang tersedia dan bagaimana jemaat bisa bergabung dalam pelayanan rohani.</p>
        </div>

        <div className="grid gap-6 lg:grid-cols-2">
          {ministries.map((item) => (
            <div key={item.name} className="card">
              <p className="text-xl font-semibold text-primary">{item.name}</p>
              <p className="mt-3 text-slate-600">{item.description}</p>
            </div>
          ))}
        </div>

        <div className="rounded-[2rem] bg-primary/5 p-8 text-slate-700 shadow-sm">
          <h2 className="text-2xl font-bold text-primary">Gabung Pelayanan</h2>
          <p className="mt-4 text-slate-600">Kami membuka peluang bagi semua jemaat untuk melayani berdasarkan karunia masing-masing. Isi formulir volunteer saat hadir atau hubungi tim pelayanan kami.</p>
        </div>
      </div>
    </section>
  )
}
