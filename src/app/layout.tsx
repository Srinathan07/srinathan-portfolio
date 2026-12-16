import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans, Inter, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const viewport: Viewport = {
  themeColor: "#E6F1FF",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Srinathan V | Data Analyst — SQL, Python, Power BI & Excel",
  description:
    "Data Analyst portfolio of Srinathan V featuring SQL analytics, Power BI dashboards, Python data workflows, and Generative AI experience.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <body className="light-blue-canvas text-[#0A2540] font-sans antialiased selection:bg-blue-700 selection:text-white">
        {children}
      </body>
    </html>
  );
}
