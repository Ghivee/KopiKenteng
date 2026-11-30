import { createOpenAI } from "@ai-sdk/openai";
import { streamText } from "ai";
import { getProducts, getSiteSettings } from "@/app/admin/actions";
import { KATALOG_BAWAAN } from "@/lib/katalog-bawaan";
import { infoToko, rupiah } from "@/lib/toko";
import { kunciGroq } from "@/lib/groq";

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
  const apiKey = kunciGroq();
  if (!apiKey) return new Response("Tanya jawab belum diaktifkan", { status: 503 });

  const body = await req.json().catch(() => null);
  // Hanya percakapan pendek dari pengunjung dan asisten; peran "system" dari luar ditolak.
  const messages = (Array.isArray(body?.messages) ? body.messages : [])
    .filter((m: any) => (m?.role === "user" || m?.role === "assistant") && typeof m.content === "string")
    .slice(-8)
    .map((m: any) => ({ role: m.role, content: m.content.slice(0, 800) }));
  if (!messages.length) return new Response("Pertanyaan kosong", { status: 400 });

  const [products, settings] = await Promise.all([getProducts(), getSiteSettings()]);
  const toko = infoToko(settings);
  const katalog = (settings === null ? KATALOG_BAWAAN : products)
    .map((p) => `- ${p.name} (${p.category}), ${p.weightGram} g, ${rupiah(p.price)}, ${p.available ? "tersedia" : "stok habis"}. ${p.tastingNotes}`)
    .join("\n");

  const system = `Anda menjawab pertanyaan pengunjung situs Kopi Kenteng dalam bahasa Indonesia, singkat (paling banyak dua paragraf pendek), tanpa emoji.
Data toko:
${katalog || "- Katalog sedang kosong."}
WhatsApp: ${toko.phone}. Jam buka: ${toko.hours}. Alamat: ${toko.address}.
Pesan lewat WhatsApp, bayar lewat transfer, ongkos kirim ditanggung pembeli.
Untuk hal tentang toko yang tidak tertulis di atas (jadwal sangrai, lama kirim, diskon, dan lainnya), katakan belum ada informasinya dan arahkan ke WhatsApp. Jangan mengarang.
Pengetahuan umum tentang kopi dan cara seduh boleh dijawab. Di luar topik kopi, tolak dengan sopan.`;

  const groq = createOpenAI({ baseURL: "https://api.groq.com/openai/v1", apiKey });
  const result = await streamText({ model: groq("openai/gpt-oss-20b"), system, messages, maxTokens: 700 });
  return result.toDataStreamResponse();
}
