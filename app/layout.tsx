import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BetShelf — Betting codes, with more clarity",
  description: "Discover, compare and purchase betting codes from independent providers. 18+ only. No outcomes are guaranteed.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}