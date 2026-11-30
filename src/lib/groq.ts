// Kunci Groq (console.groq.com/keys). Di proyek Vercel kunci ini disimpan dengan nama PLACES_API_KEY,
// jadi kedua nama diterima. Hanya dipakai di server.
export const kunciGroq = () => (process.env.GROQ_API_KEY || process.env.PLACES_API_KEY || "").trim();
