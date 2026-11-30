import { getSiteSettings } from "../../actions";
import SettingsClient from "./SettingsClient";
import { infoToko } from "@/lib/toko";

export default async function SettingsPage() {
  return <SettingsClient toko={infoToko(await getSiteSettings())} />;
}
