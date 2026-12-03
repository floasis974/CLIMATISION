import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/layout/header";
import { site } from "@/lib/site";
import "./globals.css";

const fontSans = Inter({
  variable: "--font-sans-family",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: site.name,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  openGraph: {
    type: "website",
    locale: site.locale,
    siteName: site.name,
    url: site.url,
  },
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="fr" className={`${fontSans.variable} h-full antialiased`}>
      <body className="relative min-h-full flex flex-col">
        <Header />
        <main className="flex-1">{children}</main>
        {/* <Footer /> — à brancher lors du bloc Footer */}
      </body>
    </html>
  );
}
