import { bacaKonten } from "@/lib/konten-server";
import Editor from "./Editor";

export default async function HalamanKonten() {
  return <Editor awal={await bacaKonten()} />;
}
