"use client";

import { updateSiteSettings } from "../../actions";
import { Galat, Judul, Kolom, UTAMA, useSimpan } from "../components/ui";
import type { InfoToko } from "@/lib/toko";

export default function SettingsClient({ toko }: { toko: InfoToko }) {
  const { sibuk, galat, jalankan } = useSimpan();
  function kirim(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    jalankan(() => updateSiteSettings(data), "Info toko tersimpan");
  }
  return (
    <div className="space-y-6">
      <Judul judul="Info toko" ket="Dipakai di halaman depan, tombol pesan, dan halaman ketentuan." />
      <form onSubmit={kirim} className="space-y-4 rounded-lg border border-border bg-card p-5">
        <Kolom label="Nomor WhatsApp" name="phone" type="tel" defaultValue={toko.phone} bantuan="Semua tombol Pesan mengarah ke nomor ini." required />
        <Kolom label="Jam buka" name="hours" defaultValue={toko.hours} required />
        <Kolom area label="Alamat" name="address" defaultValue={toko.address} required />
        <div className="grid gap-4 sm:grid-cols-2">
          <Kolom label="Instagram" name="instagram" defaultValue={toko.instagram} required />
          <Kolom label="Email" name="email" type="email" defaultValue={toko.email} required />
        </div>
        <Kolom area label="Kutipan pemilik (boleh kosong)" name="storyQuote" maxLength={300} defaultValue={toko.storyQuote} bantuan="Tampil di samping bagian Cara pesan. Tulis dengan kata-kata Anda sendiri." />
        <Galat pesan={galat} />
        <button type="submit" disabled={sibuk} className={UTAMA}>{sibuk ? "Menyimpan…" : "Simpan info toko"}</button>
      </form>
    </div>
  );
}
