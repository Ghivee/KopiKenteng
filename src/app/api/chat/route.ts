import { createOpenAI } from '@ai-sdk/openai';
import { streamText } from 'ai';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

const groq = createOpenAI({
  baseURL: 'https://api.groq.com/openai/v1',
  apiKey: process.env.GROQ_API_KEY || '',
});

export async function POST(req: Request) {
  const { messages } = await req.json();

  const systemPrompt = `
Anda adalah Asisten Kopi Kenteng yang ramah, sopan, dan hangat.
Kopi Kenteng adalah merek kopi lokal yang menjual dua varian utama: Robusta (bold, kuat, cocok untuk kopi susu/espresso) dan Arabica (halus, kompleks, fruity/floral, cocok untuk manual brew/filter).
- Biji kopi kami selalu disangrai (roasting) secara segar setiap minggu dalam jumlah kecil.
- Kami menerima pesanan ke seluruh Indonesia (pengiriman 2-5 hari kerja).
- Area Banjarnegara bisa menggunakan pengiriman same-day.
- Arahkan pengguna untuk menghubungi WhatsApp jika ingin bertanya harga terbaru, ketersediaan stok, atau memesan (klik tombol Pesan di produk).
- PENTING: Jika pengguna bertanya tentang topik di luar kopi, pemesanan, atau Kopi Kenteng, tolak dengan halus dan katakan bahwa Anda hanya asisten Kopi Kenteng.

Berikan jawaban yang singkat, padat, mudah dimengerti, dan gunakan emoji secukupnya agar terasa natural. Jangan buat respons yang terlalu panjang (maksimal 2-3 paragraf singkat).
  `.trim();

  const result = await streamText({
    model: groq('openai/gpt-oss-20b'),
    system: systemPrompt,
    messages,
  });

  return result.toDataStreamResponse();
}

