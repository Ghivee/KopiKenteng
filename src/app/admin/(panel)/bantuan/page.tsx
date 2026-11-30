const BAGIAN: [string, string[]][] = [
  ["Mengubah teks, foto, warna, atau susunan halaman", ["Buka Konten dan tampilan, pilih bagian, ubah isinya. Pratinjau di samping (atau tombol Pratinjau) berubah seketika.", "Perubahan masih berupa draf di perangkat ini. Tekan Pasang ke situs agar tayang."]],
  ["Salah ubah", ["Buka Riwayat, cari catatannya, lalu tekan Pulihkan.", "Draf yang belum dipasang bisa dibuang dengan Buang draf."]],
  ["Melihat siapa yang masuk admin", ["Buka Riwayat, pilih Log masuk. Percobaan gagal dari lokasi yang tidak dikenal berarti kata sandi sebaiknya diganti."]],
  ["Menambah atau mengubah produk", ["Buka Produk, tekan Tambah produk (atau Ubah pada produk yang ada).", "Isi nama, jenis, harga, berat, dan catatan rasa. Pilih foto (maksimal 3 MB).", "Tekan Simpan produk. Perubahan langsung tampil di situs."]],
  ["Stok habis", ["Tekan Tandai habis pada produk itu. Foto menjadi abu-abu dan tombolnya berubah menjadi Tanya stok.", "Tekan Tandai tersedia bila stok sudah ada."]],
  ["Promo", ["Isi judul dan keterangan, centang Tayangkan promo di situs, lalu simpan.", "Hilangkan centang bila promo selesai."]],
  ["Ganti nomor WhatsApp atau jam buka", ["Buka Info toko, ubah isinya, lalu simpan."]],
  ["Ganti kata sandi admin", ["Di Vercel, buka Settings, Environment Variables, ubah ADMIN_PASS, lalu Redeploy."]],
  ["Muncul pesan database belum tersambung", ["Di Vercel, periksa DATABASE_URL dan DIRECT_URL, lalu Redeploy.", "Proyek Supabase gratis dijeda bila lama tidak dipakai. Buka supabase.com dan aktifkan lagi.", "Bila tabel belum ada, ikuti ADMIN.md di repositori."]],
  ["Foto gagal diunggah", ["Periksa NEXT_PUBLIC_SUPABASE_URL dan SUPABASE_SERVICE_ROLE_KEY di Vercel.", "Di Supabase, buka Storage dan pastikan bucket bernama images ada dan bersifat public."]],
];

export default function Bantuan() {
  return (
    <div className="space-y-8">
      <h1 className="font-[family-name:var(--font-poppins)] text-2xl font-semibold">Bantuan</h1>
      {BAGIAN.map(([judul, langkah]) => (
        <section key={judul}>
          <h2 className="font-semibold">{judul}</h2>
          <ol className="mt-2 list-decimal space-y-1 pl-5 text-sm leading-relaxed text-muted-foreground">
            {langkah.map((l) => <li key={l}>{l}</li>)}
          </ol>
        </section>
      ))}
    </div>
  );
}
