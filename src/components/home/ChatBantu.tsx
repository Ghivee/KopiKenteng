"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "ai/react";
import { AnimatePresence, motion } from "framer-motion";
import ReactMarkdown from "react-markdown";
import { ArrowUp, RotateCcw, Square, X } from "lucide-react";
import type { Konten } from "@/lib/konten";
import { LEMBUT } from "@/components/gerak/muncul";
import { catatKunjungan } from "@/lib/catat-klien";
import LogoAi from "./LogoAi";

/* Penanda menunggu. Tahapnya tidak dibuat-buat: yang tampil hanya status nyata dan lamanya menunggu. */
function Berpikir() {
  const [detik, setDetik] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setDetik((x) => x + 1), 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.div role="status" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
      <LogoAi sibuk />
      <div className="min-w-0 flex-1 rounded-2xl rounded-tl-sm bg-muted px-3.5 py-3">
        <p className="kilau text-[13px] font-medium">{detik < 10 ? "Memeriksa katalog dan menyusun jawaban" : detik < 25 ? "Masih menyusun, pertanyaannya cukup rinci" : "Lebih lama dari biasanya. Bisa dihentikan lalu dicoba lagi."}</p>
        <div aria-hidden="true" className="mt-2.5 space-y-1.5">
          <span className="skel block h-2 w-11/12 rounded-full" />
          <span className="skel block h-2 w-8/12 rounded-full" />
        </div>
      </div>
    </motion.div>
  );
}

export default function ChatBantu({ asisten }: { asisten: Konten["asisten"] }) {
  const [buka, setBuka] = useState(false);
  const isiRef = useRef<HTMLDivElement>(null);
  const kolomRef = useRef<HTMLTextAreaElement>(null);
  const tombolRef = useRef<HTMLButtonElement>(null);
  const { messages, input, handleInputChange, handleSubmit, append, isLoading, error, reload, stop, setMessages } = useChat({ api: "/api/chat" });

  useEffect(() => { if (buka) kolomRef.current?.focus(); }, [buka]);
  useEffect(() => { isiRef.current?.scrollTo({ top: isiRef.current.scrollHeight }); }, [messages, isLoading]);
  const tutup = () => { setBuka(false); tombolRef.current?.focus(); };
  const tanya = (q: string) => { catatKunjungan("tanya"); append({ role: "user", content: q }); };
  const kirim = () => { if (!input.trim() || isLoading) return; catatKunjungan("tanya"); handleSubmit(); };
  const terakhir = messages[messages.length - 1];
  const menunggu = isLoading && (!terakhir || terakhir.role === "user" || !terakhir.content);

  return (
    <div onKeyDown={(e) => e.key === "Escape" && buka && tutup()}>
      <AnimatePresence>
        {buka && (
          <motion.section aria-label={asisten.nama} initial={{ opacity: 0, y: 24, scale: 0.94 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 16, scale: 0.96 }} transition={{ duration: 0.32, ease: LEMBUT }} style={{ transformOrigin: "bottom right" }} className="fixed bottom-20 left-3 right-3 z-50 flex max-h-[min(600px,calc(100svh-6.5rem))] flex-col overflow-hidden rounded-2xl border border-border bg-card shadow-2xl sm:left-auto sm:right-6 sm:w-[400px]">
            <div className="flex items-center gap-3 border-b border-border py-3 pl-4 pr-2">
              <LogoAi sibuk={isLoading} ukuran={34} />
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold">{asisten.nama}</p>
                <p className="text-xs text-muted-foreground">{isLoading ? "Sedang menyusun jawaban" : "Asisten AI · cek harga & stok di WhatsApp"}</p>
              </div>
              {messages.length > 0 && <button type="button" onClick={() => { stop(); setMessages([]); }} aria-label="Mulai percakapan baru" className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-muted"><RotateCcw aria-hidden="true" className="h-4 w-4" /></button>}
              <button type="button" onClick={tutup} aria-label="Tutup asisten" className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-muted"><X aria-hidden="true" className="h-4 w-4" /></button>
            </div>
            <div ref={isiRef} aria-live="polite" className="flex min-h-52 flex-1 flex-col gap-4 overflow-y-auto p-4 text-sm leading-relaxed">
              <div className="flex gap-3"><LogoAi /><p className="rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5">{asisten.sapaan}</p></div>
              {messages.length === 0 && (
                <div className="mt-auto flex flex-wrap gap-2">
                  {asisten.pertanyaan.map((q, i) => (
                    <motion.button key={q} type="button" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + i * 0.06 }} onClick={() => tanya(q)} className="min-h-11 rounded-full border border-border px-4 text-left text-[13px] font-medium hover:border-kopi-gold hover:bg-muted">{q}</motion.button>
                  ))}
                </div>
              )}
              {messages.map((m, i) => m.content && (
                m.role === "user" ? (
                  <motion.p key={m.id} initial={{ opacity: 0, y: 10, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} className="max-w-[85%] self-end whitespace-pre-wrap rounded-2xl rounded-tr-sm bg-primary px-3.5 py-2.5 text-primary-foreground">{m.content}</motion.p>
                ) : (
                  <motion.div key={m.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="flex gap-3">
                    <LogoAi sibuk={isLoading && i === messages.length - 1} />
                    <div className={`jawaban min-w-0 rounded-2xl rounded-tl-sm bg-muted px-3.5 py-2.5 ${isLoading && i === messages.length - 1 ? "mengetik" : ""}`}>
                      <ReactMarkdown components={{ a: ({ children, href }) => <a href={href} target="_blank" rel="noopener noreferrer" className="font-semibold underline">{children}</a> }} disallowedElements={["img"]}>{m.content}</ReactMarkdown>
                    </div>
                  </motion.div>
                )
              ))}
              {menunggu && <Berpikir />}
              {error && (
                <div role="alert" className="text-destructive">
                  Jawaban belum berhasil dimuat. Pertanyaan Anda tidak hilang. <button type="button" onClick={() => reload()} className="min-h-11 font-semibold underline">Coba lagi</button>
                </div>
              )}
            </div>
            <form onSubmit={(e) => { e.preventDefault(); kirim(); }} className="flex items-end gap-2 border-t border-border p-3">
              <label htmlFor="tanya" className="sr-only">Pertanyaan Anda</label>
              <textarea id="tanya" ref={kolomRef} rows={1} value={input} onChange={handleInputChange} onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); kirim(); } }} maxLength={500} placeholder="Tanya soal kopi" className="max-h-28 min-h-11 min-w-0 flex-1 resize-none rounded-xl border border-border bg-background px-3.5 py-2.5 text-base" />
              {isLoading ? (
                <button type="button" onClick={stop} aria-label="Hentikan jawaban" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground"><Square aria-hidden="true" className="h-4 w-4" /></button>
              ) : (
                <button type="submit" disabled={!input.trim()} aria-label="Kirim" className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground disabled:opacity-40"><ArrowUp aria-hidden="true" className="h-4 w-4" /></button>
              )}
            </form>
          </motion.section>
        )}
      </AnimatePresence>
      <motion.button ref={tombolRef} type="button" onClick={() => (buka ? tutup() : setBuka(true))} aria-expanded={buka} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 1, duration: 0.5, ease: LEMBUT }} whileHover={{ y: -2 }} whileTap={{ scale: 0.96 }} className="fixed bottom-4 right-3 z-50 inline-flex min-h-14 items-center gap-2.5 rounded-full border border-white/15 bg-kopi-brown py-2 pl-2 pr-5 text-sm font-semibold text-white shadow-xl sm:right-6">
        <LogoAi ukuran={36} />
        {buka ? "Tutup" : "Tanya AI"}
      </motion.button>
    </div>
  );
}
