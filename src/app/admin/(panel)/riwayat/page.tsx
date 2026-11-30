import { bacaRiwayat } from "../../riwayat-actions";
import Daftar from "./Daftar";

export default async function HalamanRiwayat() {
  // Tanpa database, peringatan di rangka admin sudah menjelaskan penyebabnya.
  const data = await bacaRiwayat().catch(() => null);
  return <Daftar data={data} />;
}
