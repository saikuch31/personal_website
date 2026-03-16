import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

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
      <body className="min-h-screen bg-[#0f1115] text-zinc-100 antialiased">
        <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(255,255,255,0.06),_transparent_40%),linear-gradient(180deg,_rgba(15,17,21,1),_rgba(12,13,17,1))]">
          <div className="mx-auto flex min-h-screen w-full max-w-4xl flex-col px-6">
            <header className="sticky top-0 z-50 bg-[#0f1115]/90 py-6 backdrop-blur">
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-4">
                <Link className="text-base font-semibold text-white" href="/#top">
                  Personal Site
                </Link>
                <nav className="flex flex-wrap items-center gap-4 text-sm text-zinc-300">
                  <Link className="transition hover:text-white" href="/#top">
                    Home
                  </Link>
                  <Link className="transition hover:text-white" href="/#education">
                    Education
                  </Link>
                  <Link className="transition hover:text-white" href="/#experience">
                    Experience
                  </Link>
                  <Link className="transition hover:text-white" href="/#projects">
                    Projects
                  </Link>
                </nav>
              </div>
            </header>
            <main className="flex-1 py-10">{children}</main>
            <footer className="border-t border-white/10 py-6 text-sm text-zinc-500">
              Computer science student focused on software engineering, ML, and product-minded development.
            </footer>
          </div>
        </div>
      </body>
    </html>
  );
}
