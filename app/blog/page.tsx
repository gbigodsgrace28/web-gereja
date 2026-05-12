import Link from 'next/link'

const posts = [
  { title: 'Renungan Minggu Ini', excerpt: 'Isi renungan singkat untuk menumbuhkan iman dan keluarga dalam Tuhan.', tag: 'Renungan' },
  { title: 'Kesaksian Pemuda', excerpt: 'Perjalanan iman dan pelayanan pemuda di GBI God&apos;s Grace.', tag: 'Komunitas' },
  { title: 'Tips Doa Efektif', excerpt: 'Cara membangun kehidupan doa yang kuat dan konsisten setiap hari.', tag: 'Doa' },
]

export default function BlogPage() {
  return (
    <section className="container">
      <div className="space-y-6">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Blog Rohani</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Artikel & Renungan</h1>
          <p className="mt-4 text-slate-600">Baca artikel rohani, renungan, dan kesaksian untuk memperkuat iman jemaat dan komunitas.</p>
        </div>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <input type="search" placeholder="Cari artikel..." className="w-full rounded-3xl border border-slate-200 bg-white px-5 py-3 text-sm shadow-sm outline-none focus:border-primary sm:max-w-md" />
          <div className="flex flex-wrap gap-3">
            <button className="btn">Renungan</button>
            <button className="btn bg-slate-100 text-primary hover:bg-slate-200">Doa</button>
            <button className="btn bg-slate-100 text-primary hover:bg-slate-200">Kesaksian</button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          {posts.map((post) => (
            <article key={post.title} className="card">
              <span className="inline-flex rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-accent">
                {post.tag}
              </span>
              <h2 className="mt-4 text-2xl font-semibold text-primary">{post.title}</h2>
              <p className="mt-3 text-slate-600">{post.excerpt}</p>
              <Link href="/blog" className="mt-6 inline-flex text-sm font-semibold text-primary underline">
                Baca selengkapnya
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
