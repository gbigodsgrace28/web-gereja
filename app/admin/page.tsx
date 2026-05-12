'use client'

import { useState } from 'react'
import Link from 'next/link'

const stats = [
  { label: 'Pengumuman', value: 12 },
  { label: 'Event Terjadwal', value: 8 },
  { label: 'Khotbah', value: 24 },
  { label: 'Permohonan Doa', value: 15 },
]

const tabs = ['Overview', 'Pengumuman', 'Event', 'Doa'] as const

const recentItems = {
  Overview: [
    { title: 'Pengumuman baru dari tim worship', subtitle: 'Tayang 2 jam lalu', status: 'Live' },
    { title: 'Event Retreat Rohani', subtitle: 'Terjadwal 25 Juni 2026', status: 'Open' },
    { title: 'Permohonan doa 15 item', subtitle: 'Terbaru 10 menit lalu', status: 'Pending' },
  ],
  Pengumuman: [
    { title: 'Pelayanan musik malam ini', subtitle: 'Dipersiapkan oleh tim worship', status: 'Pending' },
    { title: 'Pendaftaran volunteer dibuka', subtitle: 'Sampai 20 Mei 2026', status: 'New' },
  ],
  Event: [
    { title: 'Youth Camp', subtitle: '15 Agustus 2026', status: 'Ready' },
    { title: 'Natal Bersama', subtitle: '24 Desember 2026', status: 'Planning' },
  ],
  Doa: [
    { title: 'Doa kesembuhan untuk Bapak Anton', subtitle: 'Dikirim 5 menit lalu', status: 'New' },
    { title: 'Doa keluarga dan pekerjaan', subtitle: 'Dikirim 1 jam lalu', status: 'Follow-up' },
  ],
}

export default function AdminPage() {
  const [activeTab, setActiveTab] = useState<(typeof tabs)[number]>('Overview')

  return (
    <section className="container">
      <div className="space-y-8">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Dashboard Admin</p>
          <h1 className="mt-4 text-4xl font-bold text-primary">Kelola Konten Gereja</h1>
          <p className="mt-4 text-slate-600">Admin dapat melihat ringkasan pengumuman, event, khotbah, dan permohonan doa secara langsung dan cepat.</p>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((item) => (
            <div key={item.label} className="card bg-gradient-to-br from-white to-slate-100 text-slate-800 transition hover:-translate-y-1 hover:shadow-lg">
              <p className="text-sm uppercase tracking-[0.2em] text-slate-500">{item.label}</p>
              <p className="mt-4 text-4xl font-bold text-primary">{item.value}</p>
            </div>
          ))}
        </div>

        <div className="grid gap-6 lg:grid-cols-[1.25fr_0.75fr]">
          <div className="card">
            <div className="flex flex-col gap-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-2xl font-semibold text-primary">Ringkasan Konten</h2>
                  <p className="mt-2 text-slate-600">Pantau performa konten terbaru, jadwal acara, dan permohonan doa.</p>
                </div>
                <div className="rounded-full bg-primary/10 px-4 py-2 text-sm font-semibold text-primary">Aktif Sekarang</div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Konten aktif</p>
                  <p className="mt-2 text-3xl font-bold text-primary">42</p>
                </div>
                <div className="rounded-3xl bg-slate-50 p-5">
                  <p className="text-sm text-slate-500">Task tersisa</p>
                  <p className="mt-2 text-3xl font-bold text-primary">6</p>
                </div>
              </div>

              <div className="rounded-[2rem] border border-slate-200 bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-primary">Filter cepat</h3>
                  <div className="inline-flex gap-2 rounded-full bg-slate-100 p-1">
                    {['Today', 'Week', 'Month'].map((label) => (
                      <button key={label} className="rounded-full px-3 py-1 text-sm text-slate-700 transition hover:bg-primary/10">
                        {label}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Terbaru</p>
                    <p className="mt-2 text-xl font-semibold text-primary">3</p>
                  </div>
                  <div className="rounded-3xl bg-slate-50 p-4">
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-500">Aktif</p>
                    <p className="mt-2 text-xl font-semibold text-primary">9</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <aside className="space-y-6">
            <div className="card">
              <h2 className="text-2xl font-semibold text-primary">Aksi Cepat</h2>
              <div className="mt-6 flex flex-col gap-3">
                <Link href="/events" className="inline-flex w-full items-center justify-center rounded-full bg-primary px-5 py-3 text-sm font-semibold text-white shadow-sm hover:bg-slate-900">
                  Tambah Event
                </Link>
                <Link href="/sermons" className="inline-flex w-full items-center justify-center rounded-full border border-primary px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10">
                  Upload Khotbah
                </Link>
                <Link href="/prayer-request" className="inline-flex w-full items-center justify-center rounded-full border border-primary px-5 py-3 text-sm font-semibold text-primary transition hover:bg-primary/10">
                  Cek Doa Masuk
                </Link>
              </div>
            </div>

            <div className="card rounded-[2rem] bg-gradient-to-br from-primary/10 via-slate-50 to-white p-6 text-slate-700 shadow-lg shadow-primary/10">
              <p className="text-sm uppercase tracking-[0.3em] text-accent">Status Layanan</p>
              <p className="mt-4 text-lg font-semibold text-primary">Dashboard aktif untuk memantau update cepat dan perbaikan konten.</p>
            </div>
          </aside>
        </div>

        <div className="card">
          <div className="flex flex-wrap items-center gap-4">
            {tabs.map((tab) => (
              <button
                key={tab}
                type="button"
                className={`rounded-full px-5 py-2 text-sm font-semibold transition ${activeTab === tab ? 'bg-primary text-white' : 'bg-slate-100 text-slate-700 hover:bg-slate-200'}`}
                onClick={() => setActiveTab(tab)}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="mt-6 grid gap-4 lg:grid-cols-3">
            {recentItems[activeTab].map((item) => (
              <div key={item.title} className="rounded-[2rem] border border-slate-200 bg-slate-50 p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-lg font-semibold text-primary">{item.title}</h3>
                  <span className="rounded-full bg-white px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-slate-600 shadow-sm">{item.status}</span>
                </div>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.subtitle}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
