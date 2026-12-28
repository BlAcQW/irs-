import type { Metadata } from "next";
import { Open_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const sans = Open_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-sans",
  display: "swap",
});

const mono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Intelligence Recovery Service — Cyber Intelligence & Digital Investigations",
  description:
    "Intelligence Recovery Service delivers cyber intelligence, incident response, and digital investigations for enterprises, law firms, and government agencies.",
  openGraph: {
    title: "Intelligence Recovery Service — Cyber Intelligence & Digital Investigations",
    description:
      "Intelligence at the speed of the threat. Incident response, forensics, and investigations.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
