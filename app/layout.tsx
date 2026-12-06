import type { Metadata } from "next";
import { Anton, Inter } from "next/font/google";
import "./globals.css";

const anton = Anton({ weight: "400", subsets: ["latin"], variable: "--font-anton" });
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "Agung Motik Pratikno Pribadi, S.T. — Civil Engineer",
  description: "Portofolio Agung Motik Pratikno Pribadi, S.T. — Civil Engineer, bangunan gedung dan jalan raya, Banjarbaru, Kalimantan Selatan.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" className={`${anton.variable} ${inter.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
