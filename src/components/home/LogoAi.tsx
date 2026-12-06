/* Logo asisten: logo Kopi Kenteng dari foto kemasan. Saat asisten bekerja, hanya cincin emasnya yang berdenyut (opacity saja, ringan). */
export default function LogoAi({ sibuk, ukuran = 28 }: { sibuk?: boolean; ukuran?: number }) {
  return (
    <span aria-hidden="true" style={{ width: ukuran, height: ukuran }} className={`relative inline-block shrink-0 rounded-full ring-2 ring-offset-1 ring-offset-transparent ${sibuk ? "denyut ring-kopi-gold" : "ring-transparent"}`}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src="/images/logo-mark.jpg" alt="" width={ukuran} height={ukuran} className="h-full w-full rounded-full object-cover" />
    </span>
  );
}
