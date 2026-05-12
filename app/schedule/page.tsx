const services = [
  { title: 'Doa Puasa', time: 'Selasa 12.00 WIT', detail: 'Gereja Pusat' },
  { title: 'Ibadah Sektor Joyfull', time: 'Selasa 18.00 WIT', detail: 'Keluarga Bpk. Fred Mosse' },
  { title: 'Ibadah Sektor Rajawali', time: 'Selasa 18.00 WIT', detail: 'Keluarga Bpk. Chale Lhaikeilota' },
  { title: 'Ibadah Sektor Debora Sion', time: 'Rabu 18.00 WIT', detail: 'Keluarga Bpk. Billy Batmanlussy' },
  { title: 'Ibadah Sektor Kalvari', time: 'Rabu 18.00 WIT', detail: 'Keluarga Bpk. Frento Parera' },
  { title: 'Ibadah Sektor Victory', time: 'Rabu 18.00 WIT', detail: 'POS PI' },
  { title: 'Ibadah Wanita Bethel Indonesia', time: 'Kamis 17.00 WIT', detail: 'Gereja Pusat' },
  { title: 'Ibadah Youth Grace Spirit Ministry', time: 'Kamis 19.00 WIT', detail: 'Gereja Pusat' },
  { title: 'Ibadah Pria Sejati', time: 'Jumat 18.00 WIT', detail: 'Keluarga Bpk. Fred Mosse' },
  { title: 'Ibadah Sektor Imanuel', time: 'Jumat 18.00 WIT', detail: 'Keluarga Bpk. Julius Dedy' },
  { title: 'Ibadah Doa Pelayan', time: 'Sabtu 17.00 WIT', detail: 'Gereja Pusat' },
  { title: 'Latihan Tim Musik', time: 'Sabtu 19.00 WIT', detail: 'Gereja Pusat' },
  { title: 'Ibadah God\'s Grace Kids', time: 'Minggu 09.00 WIT', detail: 'Gereja Pusat' },
  { title: 'Ibadah Raya', time: 'Minggu 09.00 WIT', detail: 'Gereja Pusat' },
]

export default function SchedulePage() {
  return (
    <section className="container py-16">
      <div className="space-y-8">
        <div className="text-center">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Jadwal Ibadah</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Jadwal Ibadah & Kegiatan</h1>
          <p className="mt-4 text-slate-600">Temukan informasi lengkap tentang ibadah mingguan, acara doa, dan layanan sektor di gereja kami.</p>
        </div>

        <div className="overflow-x-auto rounded-[2rem] border border-slate-200 bg-white p-4 shadow-sm">
          <table className="min-w-full text-left text-sm text-slate-700">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="px-4 py-4">Ibadah</th>
                <th className="px-4 py-4">Waktu</th>
                <th className="px-4 py-4">Lokasi</th>
              </tr>
            </thead>
            <tbody>
              {services.map((service) => (
                <tr key={service.title} className="border-b border-slate-100 hover:bg-slate-50">
                  <td className="px-4 py-4 font-semibold text-slate-900">{service.title}</td>
                  <td className="px-4 py-4">{service.time}</td>
                  <td className="px-4 py-4">{service.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
