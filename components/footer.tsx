"use client";

import { Globe, Facebook, Twitter, Instagram } from "lucide-react";

const footerLinks = {
  support: [
    { name: "Help Center", href: "#" },
    { name: "AirCover", href: "#" },
    { name: "Anti-discrimination", href: "#" },
    { name: "Disability support", href: "#" },
    { name: "Cancellation options", href: "#" },
    { name: "Report neighborhood concern", href: "#" },
  ],
  hosting: [
    { name: "Kenbab your home", href: "#" },
    { name: "AirCover for Hosts", href: "#" },
    { name: "Hosting resources", href: "#" },
    { name: "Community forum", href: "#" },
    { name: "Hosting responsibly", href: "#" },
    { name: "Join a free Hosting class", href: "#" },
  ],
  kenbab: [
    { name: "Newsroom", href: "#" },
    { name: "New features", href: "#" },
    { name: "Careers", href: "#" },
    { name: "Investors", href: "#" },
    { name: "Gift cards", href: "#" },
    { name: "Kenbab.org emergency stays", href: "#" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-muted border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Footer Links */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pb-8 border-b border-border">
          <div>
            <h3 className="font-medium text-foreground mb-4">Support</h3>
            <ul className="space-y-3">
              {footerLinks.support.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground hover:underline"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-foreground mb-4">Hosting</h3>
            <ul className="space-y-3">
              {footerLinks.hosting.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground hover:underline"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="font-medium text-foreground mb-4">Kenbab</h3>
            <ul className="space-y-3">
              {footerLinks.kenbab.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-sm text-muted-foreground hover:text-foreground hover:underline"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex flex-wrap items-center justify-center md:justify-start gap-2 text-sm text-muted-foreground">
            <span>© 2026 Kenbab, Inc.</span>
            <span>·</span>
            <a href="#" className="hover:underline">
              Terms
            </a>
            <span>·</span>
            <a href="#" className="hover:underline">
              Sitemap
            </a>
            <span>·</span>
            <a href="#" className="hover:underline">
              Privacy
            </a>
            <span>·</span>
            <a href="#" className="hover:underline">
              Your Privacy Choices
            </a>
          </div>
          <div className="flex items-center gap-6">
            <button className="flex items-center gap-2 text-sm font-medium hover:underline">
              <Globe className="h-4 w-4" />
              English (KE)
            </button>
            <span className="font-medium">KSh KES</span>
            <div className="flex items-center gap-4">
              <a href="#" className="hover:opacity-70">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="hover:opacity-70">
                <Twitter className="h-5 w-5" />
              </a>
              <a href="#" className="hover:opacity-70">
                <Instagram className="h-5 w-5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
