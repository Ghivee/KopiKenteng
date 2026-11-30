import { bacaKunjungan } from "../../riwayat-actions";
import Statistik from "./Statistik";

export default async function HalamanPengunjung() {
  const data = await bacaKunjungan().catch(() => null);
  return <Statistik data={data} kini={new Date().toISOString()} />;
}
