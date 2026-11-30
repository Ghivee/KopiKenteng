'use client'

import { useState } from 'react'
import { createTestimonial, deleteTestimonial, updateTestimonial } from "../../actions"
import { Galat, Judul, KEDUA, Kolom, TombolHapus, UTAMA, useSimpan } from "../components/ui"

function FormTestimoni({ awal, selesai }: { awal: any; selesai: () => void }) {
  const { sibuk, galat, jalankan } = useSimpan()
  async function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (await jalankan(() => (awal ? updateTestimonial(awal.id, data) : createTestimonial(data)), 'Testimoni tersimpan')) selesai()
  }
  return (
    <form onSubmit={kirim} className="space-y-4 rounded-lg border border-border bg-card p-5">
      <h2 className="font-semibold">{awal ? `Ubah testimoni ${awal.name}` : 'Testimoni baru'}</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <Kolom label="Nama pembeli" name="name" defaultValue={awal?.name} required autoFocus />
        <Kolom label="Kota" name="area" defaultValue={awal?.area} required />
      </div>
      <Kolom area label="Isi testimoni" name="quote" defaultValue={awal?.quote} bantuan="Salin apa adanya dari pembeli, dengan izinnya." required />
      <Kolom label="Nilai 1 sampai 5 (boleh kosong)" name="rating" type="number" min={1} max={5} defaultValue={awal?.rating ?? ''} bantuan="Isi hanya bila pembeli memang memberi nilai." />
      <Galat pesan={galat} />
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={sibuk} className={UTAMA}>{sibuk ? 'Menyimpan…' : 'Simpan testimoni'}</button>
        <button type="button" onClick={selesai} className={KEDUA}>Batal</button>
      </div>
    </form>
  )
}

export default function TestimonialsClient({ testimonials }: { testimonials: any[] }) {
  const [form, setForm] = useState<any>(null)
  const { jalankan } = useSimpan()
  return (
    <div className="space-y-6">
      <Judul judul="Testimoni" ket="Bagian testimoni baru muncul di situs setelah ada isinya.">
        {!form && <button type="button" onClick={() => setForm('baru')} className={UTAMA}>Tambah testimoni</button>}
      </Judul>
      {form && <FormTestimoni key={form === 'baru' ? 'baru' : form.id} awal={form === 'baru' ? null : form} selesai={() => setForm(null)} />}
      {testimonials.length === 0 ? (
        <p className="text-muted-foreground">Belum ada testimoni. Masukkan hanya ucapan dari pembeli asli.</p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {testimonials.map((t) => (
            <li key={t.id} className="flex flex-wrap items-start gap-4 py-4">
              <div className="min-w-48 flex-1">
                <p className="font-semibold">{t.name}, {t.area}{t.rating ? ` · ${t.rating} dari 5` : ''}</p>
                <p className="mt-1 text-sm text-muted-foreground">{t.quote}</p>
              </div>
              <div className="flex gap-2">
                <button type="button" onClick={() => { setForm(t); window.scrollTo({ top: 0 }) }} className={KEDUA}>Ubah<span className="sr-only"> {t.name}</span></button>
                <TombolHapus nama={`testimoni ${t.name}`} onHapus={() => jalankan(() => deleteTestimonial(t.id), 'Testimoni dihapus')} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
