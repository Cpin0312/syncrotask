"use client";

import { useState } from "react";
import { Sidebar } from "./Sidebar";
import { Menu, X } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { cn } from "@/lib/utils";

export function AppLayout({ children }: { children: React.ReactNode }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const { user } = useAuth();

  return (
    <div className="h-screen flex overflow-hidden relative">
      {user && (
        <div 
          className={`flex-shrink-0 transition-all duration-300 ease-in-out z-40 ${
            isSidebarOpen ? "w-64" : "w-0 overflow-hidden"
          } ${isSidebarOpen ? "absolute md:relative h-full shadow-2xl md:shadow-none" : ""}`}
        >
          <Sidebar />
        </div>
      )}

      {/* Overlay for mobile when sidebar is open */}
      {user && isSidebarOpen && (
        <div 
          className="fixed inset-0 bg-slate-950/50 backdrop-blur-sm z-30 md:hidden"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      <main className="flex-1 flex flex-col overflow-y-auto bg-slate-950/50 backdrop-blur-xl transition-all duration-300 relative">
        {user && (
          <button
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className={cn(
              "fixed z-50 p-3 bg-indigo-500 hover:bg-indigo-600 text-white rounded-full transition-all shadow-lg shadow-indigo-500/30",
              isSidebarOpen ? "bottom-6 left-64 ml-4 md:ml-6 md:left-6 md:absolute" : "bottom-6 left-6"
            )}
            title="Toggle Sidebar"
          >
            {isSidebarOpen ? <Menu className="w-5 h-5 hidden md:block" /> : <Menu className="w-5 h-5" />}
            {isSidebarOpen && <X className="w-5 h-5 md:hidden" />}
          </button>
        )}
        <div className={cn("flex-1 flex flex-col min-h-0", user ? (isSidebarOpen ? "pt-20 md:pt-0" : "pt-20 lg:pt-0") : "")}>
          {children}
        </div>
      </main>
    </div>
  );
}
