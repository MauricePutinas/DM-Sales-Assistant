import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "DM Sales Assistant – Verwandle DMs in Kunden",
  description:
    "Erstelle in Sekunden überzeugende Antworten auf Social-Media-DMs für Instagram, LinkedIn, TikTok, Snapchat, X & WhatsApp. Mehr Leads, schnellere Antworten, mehr Abschlüsse.",
  keywords: [
    "DM Sales",
    "Social Selling",
    "Instagram DM Antworten",
    "Lead Management",
    "Vertrieb",
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className="dark">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
