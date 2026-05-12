import Image from 'next/image'
import Link from 'next/link'

const scheduleItems = [
  { day: 'Selasa', time: '12.00 WIT', title: 'Doa Puasa', location: 'Gereja Pusat' },
  { day: 'Selasa', time: '18.00 WIT', title: 'Ibadah Sektor Joyfull', location: 'Keluarga Bpk. Fred Mosse' },
  { day: 'Selasa', time: '18.00 WIT', title: 'Ibadah Sektor Rajawali', location: 'Keluarga Bpk. Chale Lhaikeilota' },
  { day: 'Rabu', time: '18.00 WIT', title: '-', location: '-' },
  { day: 'Rabu', time: '18.00 WIT', title: 'Ibadah Sektor Debora Sion', location: 'Keluarga Bpk. Billy Batmanlussy' },
  { day: 'Rabu', time: '18.00 WIT', title: 'Ibadah Sektor Kalvari', location: 'Keluarga Bpk. Frento Parera' },
  { day: 'Rabu', time: '18.00 WIT', title: 'Ibadah Sektor Victory', location: 'POS PI' },
  { day: 'Kamis', time: '17.00 WIT', title: 'Ibadah Wanita Bethel Indonesia', location: 'Gereja Pusat' },
  { day: 'Kamis', time: '19.00 WIT', title: 'Ibadah Youth Grace Spirit Ministry', location: 'Gereja Pusat' },
  { day: 'Jumat', time: '18.00 WIT', title: 'Ibadah Pria Sejati', location: 'Keluarga Bpk. Fred Mosse' },
  { day: 'Jumat', time: '18.00 WIT', title: 'Ibadah Sektor Imanuel', location: 'Keluarga Bpk. Julius Dedy' },
  { day: 'Sabtu', time: '17.00 WIT', title: 'Ibadah Doa Pelayan', location: 'Gereja Pusat' },
  { day: 'Sabtu', time: '19.00 WIT', title: 'Latihan Tim Musik', location: 'Gereja Pusat' },
  { day: 'Minggu', time: '09.00 WIT', title: 'Ibadah God\'s Grace Kids', location: 'Gereja Pusat' },
  { day: 'Minggu', time: '09.00 WIT', title: 'Ibadah Raya', location: 'Gereja Pusat' },
]

const serviceCards = [
  { icon: 'fa-music', title: 'Ibadah Raya', description: 'Perayaan Minggu yang penuh pujian, penyembahan, dan kehadiran Tuhan.' },
  { icon: 'fa-pray', title: 'Doa Puasa', description: 'Ibadah puasa mingguan untuk mempersiapkan pelayanan dan doa bagi jemaat.' },
  { icon: 'fa-users', title: 'Sektor & Komunitas', description: 'Pelayanan sektor sesuai wilayah dengan dukungan penuh dari gereja pusat.' },
  { icon: 'fa-child', title: 'God\'s Grace Kids', description: 'Pelayanan anak setiap Minggu yang membangun karakter dan iman anak-anak.' },
  { icon: 'fa-fire', title: 'Youth Grace Spirit', description: 'Komunitas muda yang aktif dalam worship, games, dan pembinaan rohani.' },
  { icon: 'fa-bible', title: 'Khotbah & Renungan', description: 'Pengajaran Firman Tuhan untuk kehidupan rohani setiap minggu.' },
]

const galleryPreview = [1, 4, 8, 10]

const branches = [
  {
    title: "GBI God's Grace Pusat",
    address: 'Jl. DR Setia Budi No. 42 Ambon',
    image: '/photos/photo021.jpeg',
    map: 'https://maps.app.goo.gl/dfsBPz1heQDQMyX16',
  },
  {
    title: "GBI God's Grace Cabang Halong",
    address: 'Jl. PHB Halong Atas, Halong, Kec. Baguala, Kota Ambon',
    image: '/photos/photo039.jpeg',
    map: 'https://maps.app.goo.gl/Nx3VK62E2yfSBWSg8',
  },
]

export default function HomePage() {
  return (
    <main>
      <section className="hero min-h-[90vh] pb-20 pt-6">
        <div className="container relative flex min-h-[70vh] flex-col items-center justify-center text-center">
          <div className="hero-bg"></div>
          <div className="hero-overlay"></div>
          <div className="relative z-10 flex w-full flex-col items-center gap-8 px-4 text-white sm:px-0">
            <span className="hero-badge">✝ Rumah Ibadah & Pelayanan</span>
            <h1 className="max-w-4xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl">
              GBI God&apos;s Grace Ambon
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-slate-200 sm:text-xl">
              Gereja yang menjadi berkat, melayani jemaat dengan ibadah, doa, dan komunitas yang hangat di Ambon dan Halong.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row">
              <Link href="#jadwal" className="btn btn-primary">
                <i className="fas fa-calendar-alt"></i> Jadwal Ibadah
              </Link>
              <Link href="#gallery" className="btn btn-outline">
                <i className="fas fa-camera"></i> Lihat Galeri
              </Link>
            </div>
            <div className="hero-stats grid w-full max-w-3xl grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-3xl bg-white/10 p-5 text-white shadow-xl shadow-slate-950/20">
                <p className="text-3xl font-bold">2 Lokasi</p>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-300">Gereja Pusat & Halong</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5 text-white shadow-xl shadow-slate-950/20">
                <p className="text-3xl font-bold">9 Pelayanan</p>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-300">Worship, Doa, Anak, Pemuda</p>
              </div>
              <div className="rounded-3xl bg-white/10 p-5 text-white shadow-xl shadow-slate-950/20">
                <p className="text-3xl font-bold">Live Streaming</p>
                <p className="mt-2 text-sm uppercase tracking-[0.3em] text-slate-300">Facebook & Media</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="container" id="tentang">
        <div className="section-header mb-12 text-center text-white">
          <span className="section-badge">Visi & Misi</span>
          <h2 className="mt-4">Membangun jemaat setia dan berkat</h2>
          <p className="mt-4 text-slate-300">GBI Bethel Indonesia God&apos;s Grace hadir untuk menjangkau banyak jiwa dan mencerminkan kehidupan Kristus dalam jemaat.</p>
          <div className="section-line"></div>
        </div>

        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/80 p-8 shadow-xl shadow-slate-950/20">
            <h3 className="text-3xl font-semibold text-white">Visi Kami</h3>
            <p className="mt-6 text-slate-300 leading-8">Visi kami adalah menjadi gereja yang menjadi berkat, dipenuhi oleh Roh Kudus, dan hidup di dalam kebenaran Firman Allah.</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="about-feature bg-slate-900/80 p-5">
                <i className="fas fa-heart"></i>
                <span>Kasih</span>
              </div>
              <div className="about-feature bg-slate-900/80 p-5">
                <i className="fas fa-bible"></i>
                <span>Iman</span>
              </div>
              <div className="about-feature bg-slate-900/80 p-5">
                <i className="fas fa-hands-helping"></i>
                <span>Komunitas</span>
              </div>
              <div className="about-feature bg-slate-900/80 p-5">
                <i className="fas fa-church"></i>
                <span>Pelayanan</span>
              </div>
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/80 shadow-xl shadow-slate-950/20">
            <Image
              src="/photos/photo002.jpeg"
              alt="Ibadah GBI God's Grace"
              width={900}
              height={720}
              className="h-full w-full object-cover"
            />
            <div className="about-image-badge">Selalu Bersama Tuhan</div>
          </div>
        </div>
      </section>

      <section className="section-bg bg-slate-950/90" id="pelayanan">
        <div className="container">
          <div className="section-header mb-12 text-center text-white">
            <span className="section-badge">Pelayanan</span>
            <h2 className="mt-4">Fitur Utama Website</h2>
            <p className="mt-4 text-slate-300">Semua layanan teman Anda ada di sini dengan tampilan modern dan navigasi ramah mobile.</p>
            <div className="section-line"></div>
          </div>
          <div className="grid gap-6 lg:grid-cols-3">
            {serviceCards.map((item) => (
              <div key={item.title} className="card bg-slate-950/90 text-white shadow-xl shadow-slate-950/20">
                <div className="icon-box mb-5">
                  <i className={`fas ${item.icon}`}></i>
                </div>
                <h3 className="text-xl font-semibold">{item.title}</h3>
                <p className="mt-4 text-slate-300 leading-7">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="container" id="jadwal">
        <div className="section-header mb-12 text-center text-white">
          <span className="section-badge">Jadwal</span>
          <h2 className="mt-4">Jadwal Ibadah dan Kegiatan</h2>
          <p className="mt-4 text-slate-300">Informasi lengkap untuk jemaat hadir di ibadah, sektor, dan acara doa.</p>
          <div className="section-line"></div>
        </div>
        <div className="overflow-x-auto rounded-[2rem] border border-slate-800 bg-slate-950/80 p-4 shadow-xl shadow-slate-950/20">
          <table className="min-w-full border-collapse text-left text-sm text-slate-200">
            <thead>
              <tr className="border-b border-slate-800 text-slate-400">
                <th className="px-4 py-4">Hari</th>
                <th className="px-4 py-4">Waktu</th>
                <th className="px-4 py-4">Ibadah</th>
                <th className="px-4 py-4">Lokasi</th>
              </tr>
            </thead>
            <tbody>
              {scheduleItems.map((item) => (
                <tr key={`${item.day}-${item.title}`} className="border-b border-slate-800 hover:bg-slate-900/60">
                  <td className="px-4 py-4 font-semibold text-white">{item.day}</td>
                  <td className="px-4 py-4">{item.time}</td>
                  <td className="px-4 py-4">{item.title}</td>
                  <td className="px-4 py-4">{item.location}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="section-bg bg-slate-950/90" id="gallery">
        <div className="container">
          <div className="section-header mb-12 text-center text-white">
            <span className="section-badge">Galeri</span>
            <h2 className="mt-4">Kegiatan Gereja</h2>
            <p className="mt-4 text-slate-300">Foto asli dari pelayanan ibadah, doa, dan acara jemaat GBI God&apos;s Grace.</p>
            <div className="section-line"></div>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {galleryPreview.map((index) => (
              <div key={index} className="overflow-hidden rounded-[2rem] border border-slate-800 bg-slate-900/90 shadow-xl shadow-slate-950/20">
                <Image
                  src={`/photos/photo${String(index).padStart(3, '0')}.jpeg`}
                  alt={`Galeri ${index}`}
                  width={600}
                  height={600}
                  className="h-72 w-full object-cover"
                />
              </div>
            ))}
          </div>
          <div className="mt-8 text-center">
            <Link href="/gallery" className="btn btn-primary">
              Lihat Semua Foto
            </Link>
          </div>
        </div>
      </section>

      <section className="container" id="branches">
        <div className="section-header mb-12 text-center text-white">
          <span className="section-badge">Cabang</span>
          <h2 className="mt-4">Lokasi Gereja</h2>
          <p className="mt-4 text-slate-300">Dua lokasi pelayanan yang melayani jemaat setempat dan komunitas Halong.</p>
          <div className="section-line"></div>
        </div>
        <div className="grid gap-6 lg:grid-cols-2">
          {branches.map((branch) => (
            <div key={branch.title} className="rounded-[2rem] overflow-hidden border border-slate-800 bg-slate-950/80 shadow-xl shadow-slate-950/20">
              <Image src={branch.image} alt={branch.title} width={900} height={550} className="h-72 w-full object-cover" />
              <div className="p-8">
                <h3 className="text-2xl font-semibold text-white">{branch.title}</h3>
                <p className="mt-4 text-slate-300">{branch.address}</p>
                <a href={branch.map} target="_blank" rel="noreferrer" className="mt-6 inline-flex rounded-full bg-gold px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-gold-light">
                  Lihat Lokasi
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section-bg bg-slate-950/90" id="contact">
        <div className="container">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-900/95 p-10 text-white shadow-xl shadow-slate-950/20">
            <div className="grid gap-8 lg:grid-cols-[1.3fr_0.7fr] lg:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-gold">Hubungi</p>
                <h2 className="mt-4 text-4xl font-semibold">Kami Siap Mendukung</h2>
                <p className="mt-4 text-slate-300 leading-8">Kirim permohonan doa, tanyakan jadwal, atau ajukan pelayanan. Kami selalu mendukung perjalanan iman Anda.</p>
                <div className="mt-8 space-y-4">
                  <div className="rounded-3xl bg-slate-950/80 p-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">WhatsApp</p>
                    <p className="mt-2 text-xl font-semibold text-white">+62 812-3456-7890</p>
                  </div>
                  <div className="rounded-3xl bg-slate-950/80 p-5">
                    <p className="text-sm uppercase tracking-[0.2em] text-slate-400">Email</p>
                    <p className="mt-2 text-xl font-semibold text-white">info@gbigodsgrace.or.id</p>
                  </div>
                </div>
              </div>
              <div>
                <div className="rounded-[2rem] overflow-hidden border border-slate-800">
                  <Image src="/photos/photo030.jpeg" alt="Kontak GBI God's Grace" width={900} height={900} className="h-full w-full object-cover" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
