'use client'

import { FormEvent, useState } from 'react'

export default function PrayerRequestPage() {
  const [name, setName] = useState('')
  const [message, setMessage] = useState('')
  const [anonymous, setAnonymous] = useState(false)
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle')
  const [feedback, setFeedback] = useState('')

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setStatus('loading')
    setFeedback('')

    try {
      const response = await fetch('/api/prayer-request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, message, anonymous }),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData?.error || 'Gagal mengirim permohonan doa')
      }

      setStatus('success')
      setFeedback('Permohonan doa berhasil dikirim. Tim doa akan segera merespons.')
      setName('')
      setMessage('')
      setAnonymous(false)
    } catch (error) {
      setStatus('error')
      setFeedback(error instanceof Error ? error.message : 'Terjadi kesalahan saat mengirim.')
    }
  }

  return (
    <section className="container">
      <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <p className="text-sm uppercase tracking-[0.3em] text-accent">Permohonan Doa</p>
          <h1 className="text-4xl font-bold text-primary">Bagikan Permohonan Doa Anda</h1>
          <p className="text-slate-600">Tim doa kami siap mendampingi dan mendoakan setiap kebutuhan jemaat. Isi formulir dengan tenang, termasuk pilihan anonim.</p>

          <div className="rounded-[2rem] bg-white p-8 shadow-sm">
            <form className="space-y-5" onSubmit={handleSubmit}>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Nama</label>
                <input
                  type="text"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="mt-3"
                  placeholder="Nama Anda"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-slate-700">Permohonan Doa</label>
                <textarea
                  rows={6}
                  value={message}
                  onChange={(event) => setMessage(event.target.value)}
                  className="mt-3"
                  placeholder="Tuliskan kebutuhan doa Anda..."
                />
              </div>
              <div className="flex items-center gap-3">
                <input
                  id="anonymous"
                  type="checkbox"
                  checked={anonymous}
                  onChange={(event) => setAnonymous(event.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-primary focus:ring-primary"
                />
                <label htmlFor="anonymous" className="text-sm text-slate-600">Kirim sebagai anonim</label>
              </div>
              <button type="submit" className="btn" disabled={status === 'loading'}>
                {status === 'loading' ? 'Mengirim...' : 'Kirim Permohonan Doa'}
              </button>
              {feedback && (
                <p className={`mt-4 text-sm ${status === 'success' ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {feedback}
                </p>
              )}
            </form>
          </div>
        </div>

        <aside className="space-y-6 rounded-[2rem] bg-gradient-to-br from-primary/10 via-slate-50 to-white p-8 shadow-sm">
          <div>
            <p className="text-sm uppercase tracking-[0.3em] text-accent">Mengapa doa penting</p>
            <p className="mt-4 text-slate-600">Permohonan doa membantu tim doa untuk mendoakan Anda, keluarga, dan komunitas secara terfokus. Semua informasi dijaga dengan rasa hormat.</p>
          </div>
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <p className="text-lg font-semibold text-primary">Tim Doa Gereja</p>
            <p className="mt-3 text-slate-600">Pelayanan doa kami aktif mendukung jemaat setiap hari, baik melalui ibadah, online, ataupun kunjungan doa.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}
