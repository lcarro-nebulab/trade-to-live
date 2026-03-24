import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Trade To Live | Técnica, Criterio y Control Emocional",
  description: "Trading real para quienes entienden que la técnica sin control emocional no alcanza. Operativa diaria, psicotrading y consistencia.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className={`dark ${inter.variable} antialiased`}>
      <body className="min-h-screen flex flex-col bg-background text-foreground selection:bg-brand-accent selection:text-white">
        <Navbar />
        <main className="flex-1 flex flex-col">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
