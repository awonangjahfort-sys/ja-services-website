import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "J.A Services -- Importation, Masterclass & Products",
  description:
    "Source products through our platform, learn the trade with our Masterclass, or shop what's already on ground.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Radio+Canada+Big:wght@600;700&family=Red+Hat+Mono:wght@500;600&family=Red+Hat+Text:wght@400;600&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}
