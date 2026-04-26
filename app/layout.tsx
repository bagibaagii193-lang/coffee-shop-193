import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brew Coffee Shop",
  description: "Online coffee shop website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="mn">
      <body>{children}</body>
    </html>
  );
}