import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://palvia.xyz"),
  title: { default: "PALVIA | Clean Hands, Explained Simply", template: "%s | PALVIA" },
  description: "Clean hands, explained simply. Daily hygiene tips and the benefits of hand sanitizer, CDC-accurate, no hype.",
  openGraph: { siteName: "PALVIA", type: "website", url: "https://palvia.xyz" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="logo">PALVIA</Link>
          <nav>
            <Link href="/blog">Blog</Link>
            <a href="https://www.tiktok.com/@palvia.xyz" target="_blank" rel="noreferrer">TikTok</a>
            <Link href="/#subscribe" className="nav-cta">Subscribe</Link>
          </nav>
        </header>
        <main>{children}</main>
        <footer>
          <p>PALVIA — clean hands, beautifully kept.</p>
          <p className="fine">Education only, based on CDC hand-hygiene guidance. Not medical advice.</p>
        </footer>
      </body>
    </html>
  );
}
