// Katalog dari data produk asli (data/legacy-products.json). Dipakai halaman depan hanya saat basis data
// belum tersambung atau tidak menjawab; setelah tersambung, produk diatur dari halaman admin.
export const KATALOG_BAWAAN = [
  { id: "arabica", name: "Kopi Banjarnegara Arabica", category: "Arabica", tastingNotes: "Fruity • Bright Acidity • Clean Finish", price: 85000, weightGram: 100, image: "/images/produk/arabika-depan.jpg", badge: "Arabica Blend", available: true },
  { id: "robusta", name: "Kopi Banjarnegara Robusta", category: "Robusta", tastingNotes: "Earthy • Full Body • Dark Chocolate", price: 55000, weightGram: 250, image: "/images/produk/robusta-depan.jpg", badge: "Robusta Dark", available: true },
  { id: "natural", name: "Kopi Banjarnegara Natural", category: "Natural", tastingNotes: "Proses natural: biji dijemur bersama kulit buahnya", price: 45000, weightGram: 500, image: "/images/produk/natural.jpg", badge: "Natural", available: true },
];
