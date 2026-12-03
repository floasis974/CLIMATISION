import type { Metadata, Viewport } from "next";
import { Geist } from "next/font/google";
import { site } from "@/lib/site";
import "./globals.css";

const fontSans = Geist({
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
      <body className="min-h-full flex flex-col">
        {/* <Header /> — à brancher lors du bloc Header */}
        <main className="flex-1">{children}</main>
        {/* <Footer /> — à brancher lors du bloc Footer */}
      </body>
    </html>
  );
}
