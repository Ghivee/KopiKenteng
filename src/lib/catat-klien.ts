// Mengirim satu kejadian pengunjung; kegagalan diabaikan.
export function catatKunjungan(kejadian: "buka" | "pesan" | "tanya", rinci = "") {
  try {
    if (new URLSearchParams(location.search).has("pratinjau")) return;
    let rujukan = "";
    try { const h = new URL(document.referrer).host; if (h !== location.host) rujukan = h; } catch { /* langsung */ }
    navigator.sendBeacon("/api/catat", new Blob([JSON.stringify({ kejadian, rinci, rujukan, halaman: location.pathname })], { type: "application/json" }));
  } catch { /* tidak penting bagi pengunjung */ }
}
