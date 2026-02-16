import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Personal Site",
    template: "%s · Personal Site",
  },
  description: "Personal website, portfolio, and writing.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} min-h-screen bg-[#0f1115] text-zinc-100 antialiased`}
      >
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(56,189,248,0.15),_transparent_45%),radial-gradient(circle_at_30%_20%,_rgba(249,115,22,0.12),_transparent_40%),linear-gradient(180deg,_rgba(15,17,21,1),_rgba(9,10,13,1))]">
          <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-6">
            <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-[#0f1115]/80 backdrop-blur">
              <div className="mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-5">
              <div className="text-lg font-semibold tracking-wide text-white">
                Your Name
              </div>
              <nav className="flex items-center gap-6 text-sm uppercase tracking-[0.2em] text-zinc-300">
                <a className="transition hover:text-white" href="/#top">
                  Home
                </a>
                <a className="transition hover:text-white" href="/#about">
                  About
                </a>
                <a className="transition hover:text-white" href="/#experience">
                  Experience
                </a>
                <a className="transition hover:text-white" href="/#projects">
                  Projects
                </a>
                <a className="transition hover:text-white" href="/#education">
                  Education
                </a>
              </nav>
              </div>
            </header>
            <main className="flex-1 pt-28 pb-12">{children}</main>
            <footer className="border-t border-white/10 py-6 text-xs uppercase tracking-[0.2em] text-zinc-400">
              Available for collaboration · Based in Your City
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
