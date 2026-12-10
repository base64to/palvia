import type { Metadata } from "next";
import Link from "next/link";
import { Inter, Space_Mono } from "next/font/google";
import "./globals.css";

// Whyte (ABC Dinamo) is a commercial font; Inter is the closest free
// grotesque stand-in. Drop licensed Whyte files in and swap --font-whyte.
const whyte = Inter({ subsets: ["latin"], variable: "--font-whyte" });
const spaceMono = Space_Mono({ weight: ["400", "700"], subsets: ["latin"], variable: "--font-space-mono" });

export const metadata: Metadata = {
  metadataBase: new URL("https://palvia.xyz"),
  title: { default: "PALVIA | Clean Hands, Explained Simply", template: "%s | PALVIA" },
  description: "Clean hands, explained simply. Daily hygiene tips and the benefits of hand sanitizer, CDC-accurate, no hype.",
  openGraph: { siteName: "PALVIA", type: "website", url: "https://palvia.xyz" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${whyte.variable} ${spaceMono.variable}`}>
      <body>
        <header className="site-header">
          <Link href="/" className="logo">
            <svg className="logo-mark" viewBox="0 0 400 400" aria-hidden="true">
              <defs><clipPath id="nav-drop"><path d="M200 42 C200 42 92 176 92 252 a108 108 0 0 0 216 0 C308 176 200 42 200 42 Z"/></clipPath></defs>
              <g transform="translate(400 0) scale(-1 1)" fill="none" stroke="currentColor" strokeWidth="26" strokeLinecap="round">
                <path d="M200 42 C200 42 92 176 92 252 a108 108 0 0 0 216 0 C308 176 200 42 200 42 Z"/>
                <g clipPath="url(#nav-drop)">
                  <path d="M70 196 C120 150 165 150 205 196 C245 242 285 244 330 206"/>
                  <path d="M70 248 C120 202 165 202 205 248 C245 294 285 296 330 258"/>
                  <path d="M70 300 C120 254 165 254 205 300 C245 346 285 348 330 310"/>
                </g>
              </g>
            </svg>
            PALVIA
          </Link>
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
