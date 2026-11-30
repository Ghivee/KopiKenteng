"use client";

import { useEffect, useRef, useState } from "react";
import { useChat } from "ai/react";
import { MessageCircle, X } from "lucide-react";

const CONTOH = ["Apa bedanya Arabica dan Robusta?", "Bagaimana cara memesan?"];

export default function ChatBantu() {
  const [buka, setBuka] = useState(false);
  const isiRef = useRef<HTMLDivElement>(null);
  const kolomRef = useRef<HTMLInputElement>(null);
  const tombolRef = useRef<HTMLButtonElement>(null);
  const { messages, input, handleInputChange, handleSubmit, append, isLoading, error } = useChat({ api: "/api/chat" });

  useEffect(() => { if (buka) kolomRef.current?.focus(); }, [buka]);
  useEffect(() => { if (isiRef.current) isiRef.current.scrollTop = isiRef.current.scrollHeight; }, [messages, isLoading]);
  const tutup = () => { setBuka(false); tombolRef.current?.focus(); };

  return (
    <div onKeyDown={(e) => e.key === "Escape" && buka && tutup()}>
      {buka && (
        <section aria-label="Tanya jawab otomatis" className="fixed bottom-20 left-4 right-4 z-50 flex max-h-[min(500px,calc(100svh-7rem))] flex-col overflow-hidden rounded-xl border border-border bg-card shadow-xl sm:left-auto sm:w-96">
          <div className="flex items-center justify-between border-b border-border py-2 pl-4 pr-2">
            <p className="text-sm font-semibold">Tanya soal kopi <span className="font-normal text-muted-foreground">(dijawab AI)</span></p>
            <button type="button" onClick={tutup} aria-label="Tutup tanya jawab" className="inline-flex h-11 w-11 items-center justify-center rounded-lg hover:bg-muted"><X aria-hidden="true" className="h-4 w-4" /></button>
          </div>
          <div ref={isiRef} aria-live="polite" className="flex min-h-32 flex-1 flex-col gap-3 overflow-y-auto p-4 text-sm leading-relaxed">
            {messages.length === 0 && (
              <>
                <p className="text-muted-foreground">Jawaban otomatis bisa keliru. Harga dan stok pastikan lewat WhatsApp.</p>
                {CONTOH.map((q) => (
                  <button key={q} type="button" onClick={() => append({ role: "user", content: q })} className="min-h-11 rounded-lg border border-border px-3 text-left hover:bg-muted">{q}</button>
                ))}
              </>
            )}
            {messages.map((m) => (
              <p key={m.id} className={`max-w-[85%] whitespace-pre-wrap rounded-lg px-3 py-2 ${m.role === "user" ? "self-end bg-primary text-primary-foreground" : "self-start bg-muted"}`}>{m.content}</p>
            ))}
            {isLoading && messages[messages.length - 1]?.role === "user" && <p className="text-muted-foreground">Menyusun jawaban…</p>}
            {error && <p role="alert" className="text-destructive">Jawaban gagal dimuat. Coba lagi atau tanyakan lewat WhatsApp.</p>}
          </div>
          <form onSubmit={handleSubmit} className="flex gap-2 border-t border-border p-3">
            <label htmlFor="tanya" className="sr-only">Pertanyaan Anda</label>
            <input id="tanya" ref={kolomRef} value={input} onChange={handleInputChange} maxLength={500} placeholder="Tulis pertanyaan" className="min-h-11 min-w-0 flex-1 rounded-lg border border-border bg-background px-3 text-base" />
            <button type="submit" disabled={!input.trim() || isLoading} className="min-h-11 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground disabled:opacity-50">Kirim</button>
          </form>
        </section>
      )}
      <button ref={tombolRef} type="button" onClick={() => (buka ? tutup() : setBuka(true))} aria-expanded={buka} className="fixed bottom-4 right-4 z-50 inline-flex min-h-12 items-center gap-2 rounded-lg border border-white/20 bg-kopi-brown px-4 text-sm font-semibold text-white shadow-lg">
        <MessageCircle aria-hidden="true" className="h-4 w-4" />
        {buka ? "Tutup" : "Tanya"}
      </button>
    </div>
  );
}
