import type { Metadata } from "next";
import { DM_Sans, Newsreader } from "next/font/google";
import "./globals.css";
import { AiConnectShell } from "@/components/AiConnectShell";

const newsreader = Newsreader({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://nusantarenz-aiconnect.vercel.app"),
  title: "Nusantarenz Kitchen & Coffee",
  description:
    "Indonesian cooking and archipelago coffee in Kemang, BSD Breeze, and Menteng.",
  openGraph: {
    title: "Nusantarenz Kitchen & Coffee",
    description:
      "Indonesian cooking and archipelago coffee in Kemang, BSD Breeze, and Menteng.",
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
      className={`${newsreader.variable} ${dmSans.variable}`}
    >
      <body>
        <AiConnectShell>{children}</AiConnectShell>
      </body>
    </html>
  );
}
