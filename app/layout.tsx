import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VANTER — автомобили с прозрачной историей",
  description:
    "Автомобили в наличии, комплексная диагностика, прозрачная история и персональный подбор в VANTER.",
  icons: {
    icon: "favicon.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ru">
      <body>{children}</body>
    </html>
  );
}
