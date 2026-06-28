import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "OLOKUN — Botánica Sagrada",
  description: "Botánica premium inspirada en Olokun, señor de las profundidades del océano. Hierbas, rituales y esencias sagradas de la tradición Yoruba.",
  keywords: ["botánica", "Olokun", "Yoruba", "hierbas sagradas", "rituales", "esencias"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" className="h-full antialiased">
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
