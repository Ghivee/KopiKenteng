import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4 bg-background">
      <h1 className="text-6xl font-bold font-[family-name:var(--font-poppins)] text-kopi-gold mb-4">404</h1>
      <h2 className="text-2xl font-semibold mb-4">Halaman Tidak Ditemukan</h2>
      <p className="text-muted-foreground max-w-md mx-auto mb-8">
        Maaf, halaman yang Anda cari mungkin telah dipindahkan, dihapus, atau memang tidak pernah ada.
      </p>
      <Link href="/">
        <Button className="bg-kopi-gold text-kopi-brown hover:bg-kopi-gold/90 font-semibold">
          Kembali ke Beranda
        </Button>
      </Link>
    </div>
  )
}
