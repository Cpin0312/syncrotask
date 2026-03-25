"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { LayoutDashboard, CheckSquare, Calendar, LogOut } from "lucide-react";
import { useAuth } from "@/context/AuthContext";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";

export const routes = [
  {
    label: "Dashboard",
    icon: LayoutDashboard,
    href: "/",
  },
  {
    label: "Tasks",
    icon: CheckSquare,
    href: "/tasks",
  },
  {
    label: "Calendar",
    icon: Calendar,
    href: "/calendar",
  },
];

export function Sidebar() {
  const pathname = usePathname();
  const { user } = useAuth();

  if (!user) return null;

  return (
    <>
      {/* Desktop Sidebar (Left) */}
      <div className="hidden md:flex flex-col h-full bg-slate-900 text-white w-64 border-r border-slate-800 transition-all duration-300 relative z-40 shadow-2xl">
        <div className="px-4 py-6 flex-1">
          <Link href="/" className="flex items-center pl-2 mb-10 transition-transform hover:scale-105 active:scale-95">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center mr-3 shadow-lg shadow-indigo-500/30">
              <span className="font-bold text-white text-xl">S</span>
            </div>
            <h1 className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
              SyncroTask
            </h1>
          </Link>
          <div className="space-y-3">
            {routes.map((route) => (
              <Link
                key={route.href}
                href={route.href}
                className={cn(
                  "text-[15px] group flex px-4 py-3.5 w-full justify-start font-medium cursor-pointer rounded-xl transition-all duration-200 active:scale-95",
                  pathname === route.href
                    ? "text-white bg-indigo-500 shadow-lg shadow-indigo-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800"
                )}
              >
                <div className="flex items-center flex-1">
                  <route.icon className={cn("h-5 w-5 mr-3")} />
                  {route.label}
                </div>
              </Link>
            ))}
          </div>
        </div>
        <div className="px-4 py-6 border-t border-slate-800/50">
          <button
            onClick={() => signOut(auth)}
            className="text-[15px] group flex px-4 py-3.5 w-full justify-start font-medium cursor-pointer text-slate-400 hover:text-red-400 hover:bg-red-500/10 rounded-xl transition-all duration-200 active:scale-95"
          >
            <div className="flex items-center flex-1">
              <LogOut className="h-5 w-5 mr-3" />
              Sign Out
            </div>
          </button>
        </div>
      </div>

      {/* Mobile Bottom Navigation Bar (App-like feel) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 h-20 bg-slate-900 border-t border-slate-800/80 shadow-2xl z-50 flex items-center justify-around px-2 pb-safe">
        {routes.map((route) => (
          <Link
            key={route.href}
            href={route.href}
            className={cn(
              "flex flex-col items-center justify-center w-full h-full space-y-1 transition-all active:scale-90",
              pathname === route.href ? "text-indigo-400" : "text-slate-500 hover:text-slate-300"
            )}
          >
            <route.icon className={cn("h-6 w-6", pathname === route.href ? "drop-shadow-lg" : "")} />
            <span className="text-[10px] font-medium">{route.label}</span>
          </Link>
        ))}
        {/* User / Setting / Logout substitute on mobile */}
        <button
          onClick={() => signOut(auth)}
          className="flex flex-col items-center justify-center w-full h-full space-y-1 transition-all active:scale-90 text-slate-500 hover:text-red-400"
        >
          <LogOut className="h-6 w-6" />
          <span className="text-[10px] font-medium">Logout</span>
        </button>
      </div>
    </>
  );
}
