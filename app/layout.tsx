// src/app/layout.tsx
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { TopAppBar } from "@/layout/TopAppBar";
import { ThemeProvider } from "next-themes";
import { Sidebar } from "@/layout/Sidebar";
import { Toaster } from "sonner";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "Sovereign Archive - Dashboard",
  description: "Système de gestion administrative",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    // On enlève "dark" ici, next-themes s'en occupera
    <html lang="fr" suppressHydrationWarning> 
      <body className={`${inter.className} bg-background text-on-surface antialiased`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark" // Ton thème par défaut reste sombre
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex min-h-screen">
            <Sidebar />
            <div className="flex-1 flex flex-col">
              <TopAppBar />
              <main className="pt-24 pl-64 min-h-screen">
                <div className="px-8 pb-12">
                  {children}
                  <Toaster position="top-right" expand={false} richColors theme="dark" />
                </div>
              </main>
            </div>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}