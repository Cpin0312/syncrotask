import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AuthProvider } from "@/context/AuthContext";
import { AuthWrapper } from "@/components/auth/AuthWrapper";
import { AppLayout } from "@/components/layout/AppLayout";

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
            <AppLayout>
              {children}
            </AppLayout>
          </AuthWrapper>
        </AuthProvider>
      </body>
    </html>
  );
}
