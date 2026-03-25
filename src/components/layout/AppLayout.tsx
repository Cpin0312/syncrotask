"use client";

import { Sidebar } from "./Sidebar";
import { useAuth } from "@/context/AuthContext";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { user } = useAuth();

  return (
    <div className="h-[100dvh] flex overflow-hidden relative selection:bg-indigo-500/30">
      {user && <Sidebar />}

      <main className="flex-1 flex flex-col overflow-y-auto bg-slate-950/80 backdrop-blur-2xl transition-all duration-300 relative">
        <div className="flex-1 flex flex-col min-h-0 w-full h-full pb-20 md:pb-0">
          {children}
        </div>
      </main>
    </div>
  );
}
