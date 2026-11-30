// Data kontak dasar toko, dipakai bila basis data belum tersambung atau isiannya kosong.
export const TOKO_BAWAAN = {
  phone: "+62 815-5964-9530",
  email: "ghifariahmad212@gmail.com",
  address: "Banjarnegara, Jawa Tengah",
  hours: "Senin–Minggu, 09.00–17.00 WIB",
  instagram: "kopikenteng",
  storyQuote: "",
};
export type InfoToko = typeof TOKO_BAWAAN;

export const PETA = "https://maps.app.goo.gl/CQx1vkLC66iJLccg6";
// Kalimat bawaan lama di skema basis data bukan ucapan pemilik, jadi tidak ditampilkan.
const KUTIPAN_LAMA = "Kesederhanaan yang dibalut dengan kehangatan premium.";

export function infoToko(s: Partial<Record<keyof InfoToko, string | null>> | null | undefined): InfoToko {
  const hasil = { ...TOKO_BAWAAN };
  for (const k of Object.keys(hasil) as (keyof InfoToko)[]) {
    const v = s?.[k]?.trim();
    if (v) hasil[k] = v;
  }
  if (hasil.storyQuote === KUTIPAN_LAMA) hasil.storyQuote = "";
  hasil.instagram = hasil.instagram.replace(/^@/, "");
  return hasil;
}

export function nomorWa(phone: string) {
  const angka = phone.replace(/\D/g, "");
  return angka.startsWith("0") ? "62" + angka.slice(1) : angka;
}
export const linkWa = (phone: string, pesan: string) => `https://wa.me/${nomorWa(phone)}?text=${encodeURIComponent(pesan)}`;
export const rupiah = (n: number) => "Rp " + n.toLocaleString("id-ID");
