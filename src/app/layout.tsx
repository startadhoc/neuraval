import "./globals.css";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Neuraval - Web & AI Solutions",
  description: "Empowering businesses with Website Development & AI Automation",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900">
        {/* Navbar */}
        <header className="bg-white shadow-md sticky top-0 z-50">
          <nav className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
            <Link href="/" className="text-2xl font-bold text-blue-600">
              Neuraval
            </Link>
            <div className="space-x-6">
              <Link href="/" className="hover:text-blue-600">Home</Link>
              <Link href="/about" className="hover:text-blue-600">About</Link>
              <Link href="/services" className="hover:text-blue-600">Services</Link>
              <Link href="/portfolio" className="hover:text-blue-600">Portfolio</Link>
              <Link href="/contact" className="hover:text-blue-600">Contact</Link>
            </div>
          </nav>
        </header>

        {/* Main Content */}
        <main className="max-w-6xl mx-auto px-6 py-10">{children}</main>

        {/* Footer */}
        <footer className="bg-gray-100 text-center py-6 mt-10">
          <p className="text-sm text-gray-600">
            © {new Date().getFullYear()} Neuraval. All rights reserved.
          </p>
        </footer>
      </body>
    </html>
  );
}
