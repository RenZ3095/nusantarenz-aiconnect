import type { Metadata } from "next";
import { Cormorant_Garamond, Instrument_Sans } from "next/font/google";
import "./globals.css";
import { AiConnectShell } from "@/components/AiConnectShell";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const instrumentSans = Instrument_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nusantarenz-aiconnect.vercel.app"),
  title: "Nusantarenz Kitchen & Coffee",
  description:
    "Indonesian cooking over ember and single-origin coffee across Kemang, BSD Breeze, and Menteng.",
  openGraph: {
    title: "Nusantarenz Kitchen & Coffee",
    description:
      "Indonesian cooking over ember and single-origin coffee across Kemang, BSD Breeze, and Menteng.",
    type: "website",
    images: [
      {
        url: "/images/nusantarenz-hero.jpg",
        width: 1344,
        height: 756,
        alt: "Nusantarenz Kitchen & Coffee dining table",
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${instrumentSans.variable}`}
    >
      <body>
        <AiConnectShell>{children}</AiConnectShell>
      </body>
    </html>
  );
}
