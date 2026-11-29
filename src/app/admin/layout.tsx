export const dynamic = 'force-dynamic'

import Sidebar from "./components/Sidebar";

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] bg-background flex flex-col md:flex-row">
      <Sidebar />
      <main className="flex-1 bg-muted/20 border-l border-border/50">
        <div className="h-full overflow-y-auto p-6 md:p-10">
          <div className="max-w-5xl mx-auto space-y-8">
            {children}
          </div>
        </div>
      </main>
    </div>
  )
}
