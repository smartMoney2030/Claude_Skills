import { Link } from "wouter";
import { Flame, Menu, X } from "lucide-react";
import { useState } from "react";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const links = [
    { label: "Skills Library", href: "/" },
    { label: "What You Can Do", href: "/" },
    { label: "How to Use", href: "/" },
    { label: "Reviews", href: "/" },
    { label: "FAQ", href: "/" },
  ];

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          <div className="flex items-center gap-2">
            <Link href="/" className="flex items-center gap-2 hover:opacity-80 transition-opacity">
              <Flame className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-white tracking-tight">Sunly AI</span>
            </Link>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex gap-6">
            {links.map((link) => (
              <Link 
                key={link.label} 
                href={link.href}
                className="text-sm font-medium text-muted-foreground hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-muted-foreground hover:text-white"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden border-t border-border bg-background">
          <div className="px-4 pt-2 pb-4 space-y-1">
            {links.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="block px-3 py-2 text-base font-medium text-muted-foreground hover:text-white hover:bg-white/5 rounded-md transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}

export function Footer() {
  return (
    <footer className="border-t border-border bg-card">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          
          {/* Logo Column */}
          <div className="space-y-4">
            <Link href="/" className="flex items-center gap-2 w-fit">
              <Flame className="h-6 w-6 text-primary" />
              <span className="text-xl font-bold text-white tracking-tight">Sunly AI</span>
            </Link>
            <p className="text-sm text-muted-foreground">
              © 2026 Sunly AI.<br />
              All rights reserved.
            </p>
          </div>

          {/* Support Column */}
          <div>
            <h3 className="font-semibold text-white mb-4">Support</h3>
            <div className="p-4 rounded-lg bg-background border border-border">
              <p className="text-sm font-medium text-white">Customer Support</p>
              <p className="text-xs text-muted-foreground mt-1">24/7/365</p>
            </div>
          </div>

          {/* Legal Column */}
          <div>
            <h3 className="font-semibold text-white mb-4">Legal</h3>
            <ul className="space-y-3">
              {['Privacy Policy', 'Terms & Conditions', 'Cookie Policy', 'Refund Policy', 'Billing Terms'].map((item) => (
                <li key={item}>
                  <Link href="/" className="text-sm text-muted-foreground hover:text-white transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Help Center Column */}
          <div>
            <h3 className="font-semibold text-white mb-4">Help Center</h3>
            <ul className="space-y-3">
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-white transition-colors">
                  Help Center
                </Link>
              </li>
              <li>
                <Link href="/" className="text-sm text-muted-foreground hover:text-white transition-colors">
                  Reviews
                </Link>
              </li>
            </ul>
            <div className="mt-4 p-4 rounded-lg bg-background border border-border flex items-center gap-3">
              <div className="w-8 h-8 rounded bg-primary/20 flex items-center justify-center flex-shrink-0">
                <span className="text-primary font-serif font-bold text-lg">C</span>
              </div>
              <div>
                <p className="text-sm font-medium text-white">Claude tutorials</p>
                <p className="text-xs text-muted-foreground">Official Guides</p>
              </div>
            </div>
          </div>

        </div>
      </div>
    </footer>
  );
}

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-[100dvh] flex flex-col bg-background text-foreground selection:bg-primary/30">
      <Navbar />
      <main className="flex-1 flex flex-col">
        {children}
      </main>
      <Footer />
    </div>
  );
}
