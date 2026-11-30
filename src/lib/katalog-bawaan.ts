// Katalog dari data produk asli (data/legacy-products.json). Dipakai halaman depan hanya saat basis data
// belum tersambung atau tidak menjawab; setelah tersambung, produk diatur dari halaman admin.
export const KATALOG_BAWAAN = [
  { id: "arabica", name: "Kopi Banjarnegara Arabica", category: "Arabica", tastingNotes: "Fruity • Bright Acidity • Clean Finish", price: 85000, weightGram: 250, image: "/legacy-assets/arabica-1.jpg", badge: "Arabica Blend", available: true },
  { id: "robusta", name: "Kopi Banjarnegara Robusta", category: "Robusta", tastingNotes: "Earthy • Full Body • Dark Chocolate", price: 55000, weightGram: 250, image: "/legacy-assets/robusta-1.jpg", badge: "Robusta Dark", available: true },
  { id: "greenbean", name: "Green Bean Banjarnegara", category: "Green Bean", tastingNotes: "Raw • Unroasted • Home Roast Ready", price: 45000, weightGram: 500, image: "/images/product-blend.jpg", badge: "Green Bean", available: true },
];
