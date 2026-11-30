// Katalog dari data produk asli (data/legacy-products.json). Dipakai halaman depan hanya saat basis data
// belum tersambung atau tidak menjawab; setelah tersambung, produk diatur dari halaman admin.
export const KATALOG_BAWAAN = [
  { id: "arabica", name: "Kopi Banjarnegara Arabica", category: "Arabica", tastingNotes: "Fruity, asam cerah, aftertaste bersih", price: 85000, weightGram: 250, image: "/legacy-assets/arabica-1.jpg", badge: null, available: true },
  { id: "robusta", name: "Kopi Banjarnegara Robusta", category: "Robusta", tastingNotes: "Earthy, body penuh, cokelat hitam", price: 55000, weightGram: 250, image: "/legacy-assets/robusta-1.jpg", badge: null, available: true },
  { id: "greenbean", name: "Green Bean Banjarnegara", category: "Green bean", tastingNotes: "Biji mentah untuk disangrai sendiri", price: 45000, weightGram: 500, image: "", badge: null, available: true },
];
