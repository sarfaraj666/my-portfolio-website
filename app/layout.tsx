import type { Metadata } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "Sk Sarfaraj Ali — Creative Developer",
  description: "Sk Sarfaraj Ali — independent developer and designer based in India. Thoughtful websites, expressive design and meaningful interactions.",
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return <html lang="en">
    <head>
      <link rel="stylesheet" href="/portfolio/style.css?v=nextjs-portfolio" />
      <link rel="stylesheet" href="/portfolio/enhancements.css?v=nextjs-portfolio" />
      <link rel="stylesheet" href="/portfolio/footer-reveal.css?v=nextjs-portfolio" />
      <link rel="stylesheet" href="/portfolio/whatsapp-swipe.css?v=nextjs-portfolio" />
    </head>
    <body>{children}</body>
  </html>;
}
