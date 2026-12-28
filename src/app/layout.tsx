import type { Metadata } from "next";
import { Noto_Sans_JP, Shippori_Mincho } from "next/font/google";
import "./globals.css";

const sans = Noto_Sans_JP({
  subsets: ["latin"],
  weight: ["400", "500", "700", "900"],
  variable: "--font-sans",
});

const display = Shippori_Mincho({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-display",
});

export const metadata: Metadata = {
  title: "女子ラクロス ルール解説",
  description:
    "日本ラクロス協会の2026年度女子ルールをもとに、試合の流れと主な反則をアニメで解説します。",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      className={`${sans.variable} ${display.variable} dark h-full antialiased`}
    >
      <body className="min-h-full bg-[#07140f] font-sans text-[#f4efe4]">
        {children}
      </body>
    </html>
  );
}
