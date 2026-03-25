import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { AuthWrapper } from "@/components/auth/AuthWrapper";
import { Sidebar } from "@/components/layout/Sidebar";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "SyncroTask",
  description: "SaaS Task Management with modern UI and advanced schedules",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${inter.className} bg-slate-950 text-slate-50 antialiased`}>
        <AuthProvider>
          <AuthWrapper>
            <div className="h-screen flex overflow-hidden">
              <Sidebar />
              <main className="flex-1 overflow-y-auto bg-slate-950/50 backdrop-blur-xl transition-all duration-300">
                {children}
              </main>
            </div>
          </AuthWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}
