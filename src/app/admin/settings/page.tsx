import { getSiteSettings } from "../actions";
import SettingsClient from "./SettingsClient";

export const metadata = {
  title: "Pengaturan Website - Kopi Kenteng Admin",
};

export default async function SettingsPage() {
  const settings = await getSiteSettings();
  
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <SettingsClient settings={settings} />
    </div>
  );
}
