'use client'

import { useState } from 'react'
import { createProduct, deleteProduct, setProductAvailable, updateProduct } from "../../actions"
import { Galat, Judul, KEDUA, KOLOM, Kolom, TombolHapus, UTAMA, useSimpan } from "../components/ui"
import { rupiah } from "@/lib/toko"

function FormProduk({ awal, selesai }: { awal: any; selesai: () => void }) {
  const [foto, setFoto] = useState<string>(awal?.image || '')
  const [pratinjau, setPratinjau] = useState<string>(awal?.image || '')
  const { sibuk, galat, setGalat, jalankan } = useSimpan()

  async function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    if (await jalankan(() => (awal ? updateProduct(awal.id, data) : createProduct(data)), 'Produk tersimpan')) selesai()
  }

  function pilihFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (file && file.size > 3 * 1024 * 1024) {
      setGalat('Ukuran foto paling besar 3 MB. Kecilkan dulu fotonya.')
      e.target.value = ''
      return
    }
    setGalat('')
    setPratinjau(file ? URL.createObjectURL(file) : foto)
  }

  return (
    <form onSubmit={kirim} className="space-y-4 rounded-lg border border-border bg-card p-5">
      <h2 className="font-semibold">{awal ? `Ubah ${awal.name}` : 'Produk baru'}</h2>
      <Kolom label="Nama produk" name="name" defaultValue={awal?.name} placeholder="Kopi Banjarnegara Arabica" required autoFocus />
      <div className="grid gap-4 sm:grid-cols-3">
        <Kolom label="Jenis" name="category" defaultValue={awal?.category} placeholder="Arabica" required />
        <Kolom label="Harga (Rp)" name="price" type="number" min={0} step={1} inputMode="numeric" defaultValue={awal?.price} placeholder="85000" bantuan="Isi 0 untuk menulis Tanya harga." required />
        <Kolom label="Berat (gram)" name="weightGram" type="number" min={0} step={1} inputMode="numeric" defaultValue={awal?.weightGram} placeholder="250" required />
      </div>
      <Kolom area label="Catatan rasa" name="tastingNotes" defaultValue={awal?.tastingNotes} placeholder="Fruity, asam cerah" required />
      <fieldset className="space-y-3">
        <legend className="text-sm font-medium">Foto</legend>
        <div className="flex flex-col gap-4 sm:flex-row">
          <div className="flex h-28 w-36 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-muted text-xs text-muted-foreground">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {pratinjau ? <img src={pratinjau} alt="Pratinjau foto" className="h-full w-full object-cover" /> : 'Belum ada foto'}
          </div>
          <div className="flex-1 space-y-3">
            <div>
              <label htmlFor="imageFile" className="text-sm">Unggah dari HP atau komputer (JPG, PNG, WebP, maks. 3 MB)</label>
              <input id="imageFile" type="file" name="imageFile" accept="image/jpeg,image/png,image/webp" onChange={pilihFile} className={KOLOM} />
            </div>
            <div>
              <label htmlFor="image" className="text-sm">Atau alamat foto</label>
              <input id="image" name="image" value={foto} onChange={(e) => { setFoto(e.target.value); setPratinjau(e.target.value) }} placeholder="https://…" className={KOLOM} />
            </div>
          </div>
        </div>
      </fieldset>
      <Kolom label="Label di foto (boleh kosong)" name="badge" defaultValue={awal?.badge ?? ''} maxLength={30} placeholder="Baru" />
      <label className="flex min-h-11 cursor-pointer items-center gap-3 text-sm font-medium">
        <input type="checkbox" name="available" defaultChecked={awal ? awal.available : true} className="h-5 w-5" />
        Stok tersedia
      </label>
      <Galat pesan={galat} />
      <div className="flex flex-wrap gap-3">
        <button type="submit" disabled={sibuk} className={UTAMA}>{sibuk ? 'Menyimpan…' : 'Simpan produk'}</button>
        <button type="button" onClick={selesai} className={KEDUA}>Batal</button>
      </div>
    </form>
  )
}

export default function ProductsClient({ products }: { products: any[] }) {
  const [form, setForm] = useState<any>(null) // null: tertutup, 'baru', atau produk yang diubah
  const [cari, setCari] = useState('')
  const { sibuk, jalankan } = useSimpan()
  const tampil = products.filter((p) => `${p.name} ${p.category}`.toLowerCase().includes(cari.toLowerCase()))
  const buka = (isi: any) => { setForm(isi); window.scrollTo({ top: 0 }) }

  return (
    <div className="space-y-6">
      <Judul judul="Produk" ket="Yang tampil di bagian Daftar kopi.">
        {!form && <button type="button" onClick={() => buka('baru')} className={UTAMA}>Tambah produk</button>}
      </Judul>
      {form && <FormProduk key={form === 'baru' ? 'baru' : form.id} awal={form === 'baru' ? null : form} selesai={() => setForm(null)} />}
      {products.length > 5 && (
        <div>
          <label htmlFor="cari" className="text-sm font-medium">Cari produk</label>
          <input id="cari" type="search" value={cari} onChange={(e) => setCari(e.target.value)} className={KOLOM} />
        </div>
      )}
      {tampil.length === 0 ? (
        <p className="text-muted-foreground">{cari ? 'Tidak ada produk yang cocok.' : 'Belum ada produk. Tekan Tambah produk untuk mengisi katalog.'}</p>
      ) : (
        <ul className="divide-y divide-border border-y border-border">
          {tampil.map((p) => (
            <li key={p.id} className="flex flex-wrap items-center gap-4 py-4">
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-lg bg-muted">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                {p.image && <img src={p.image} alt="" className="h-full w-full object-cover" />}
              </div>
              <div className="min-w-40 flex-1">
                <p className="font-semibold">{p.name}</p>
                <p className="text-sm text-muted-foreground">{p.category} · {p.weightGram} g · {p.price > 0 ? rupiah(p.price) : 'Tanya harga'}</p>
                <p className={`text-sm font-medium ${p.available ? '' : 'text-destructive'}`}>{p.available ? 'Tersedia' : 'Stok habis'}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={sibuk} onClick={() => jalankan(() => setProductAvailable(p.id, !p.available), p.available ? 'Ditandai habis' : 'Ditandai tersedia')} className={KEDUA}>{p.available ? 'Tandai habis' : 'Tandai tersedia'}</button>
                <button type="button" onClick={() => buka(p)} className={KEDUA}>Ubah<span className="sr-only"> {p.name}</span></button>
                <TombolHapus nama={p.name} onHapus={() => jalankan(() => deleteProduct(p.id), 'Produk dihapus')} />
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
