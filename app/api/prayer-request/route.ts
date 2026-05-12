import nodemailer from 'nodemailer'
import { NextResponse } from 'next/server'

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: Number(process.env.SMTP_PORT || 587),
  secure: process.env.SMTP_SECURE === 'true',
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
})

export async function POST(request: Request) {
  const body = await request.json()
  const { name, message, anonymous } = body

  if (!message || typeof message !== 'string') {
    return NextResponse.json({ error: 'Pesan permohonan doa wajib diisi.' }, { status: 400 })
  }

  const senderName = anonymous ? 'Anonim' : name || 'Pengunjung'
  const mailOptions = {
    from: process.env.SMTP_USER,
    to: process.env.SMTP_USER,
    subject: `Permohonan Doa dari ${senderName}`,
    text: `Nama: ${senderName}\nAnonim: ${anonymous ? 'Ya' : 'Tidak'}\n\nPesan:\n${message}`,
    html: `<p><strong>Nama:</strong> ${senderName}</p><p><strong>Anonim:</strong> ${anonymous ? 'Ya' : 'Tidak'}</p><p><strong>Pesan:</strong></p><p>${message.replace(/\n/g, '<br/>')}</p>`,
  }

  try {
    await transporter.sendMail(mailOptions)
    return NextResponse.json({ success: true })
  } catch (error) {
    return NextResponse.json({ error: 'Gagal mengirim email. Periksa konfigurasi SMTP.' }, { status: 500 })
  }
}
