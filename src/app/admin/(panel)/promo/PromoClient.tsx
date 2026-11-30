'use client'

import { upsertPromo } from "../../actions"
import { Galat, Judul, Kolom, UTAMA, useSimpan } from "../components/ui"

export default function PromoClient({ promo }: { promo: any }) {
  const { sibuk, galat, jalankan } = useSimpan()
  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    jalankan(() => upsertPromo(data), data.get('active') === 'on' ? 'Promo tayang di situs' : 'Promo disimpan, tidak tayang')
  }
  return (
    <div className="space-y-6">
      <Judul judul="Promo" ket="Satu banner di halaman depan, di bawah daftar kopi." />
      <form onSubmit={kirim} className="space-y-4 rounded-lg border border-border bg-card p-5">
        <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
          <input type="checkbox" name="active" defaultChecked={promo?.active} className="h-5 w-5" />
          Tayangkan promo di situs
        </label>
        <Kolom label="Judul promo" name="title" maxLength={80} defaultValue={promo?.title} />
        <Kolom area label="Keterangan" name="description" maxLength={300} defaultValue={promo?.description} bantuan="Tulis syaratnya dengan jelas." />
        <Kolom label="Berlaku sampai (boleh kosong)" name="validUntil" defaultValue={promo?.validUntil ?? ''} placeholder="31 Desember 2026" bantuan="Promo tidak mati sendiri. Hilangkan centang bila sudah berakhir." />
        <Galat pesan={galat} />
        <button type="submit" disabled={sibuk} className={UTAMA}>{sibuk ? 'Menyimpan…' : 'Simpan promo'}</button>
      </form>
    </div>
  )
}
