'use client';

import Link from 'next/link';
import { MessageCircle, Mail, Smartphone } from 'lucide-react';

export function OrvexaFooter() {
  return (
    <footer className="w-full bg-secondary border-t border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-lg font-serif font-bold text-primary mb-4">ORVEXA</h3>
            <p className="text-muted-foreground mb-4">
              Luxury interior design solutions for residential and commercial spaces.
            </p>
            <p className="text-sm text-muted-foreground">
              Hosted by Pinnacle
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wide">
              Quick Links
            </h4>
            <ul className="space-y-3">
              <li>
                <Link
                  href="/portfolio"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Portfolio
                </Link>
              </li>
              <li>
                <Link
                  href="/services"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  Services
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="text-muted-foreground hover:text-primary transition-colors"
                >
                  About Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-bold text-foreground mb-4 uppercase tracking-wide">
              Contact
            </h4>
            <div className="space-y-3">
              <a
                href="https://wa.me/254716940297"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
                <span>WhatsApp</span>
              </a>
              <a
                href="tel:+254716940297"
                className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors"
              >
                <Smartphone className="w-5 h-5" />
                <span>+254 716 940 297</span>
              </a>
              <div className="flex items-center gap-3 text-muted-foreground">
                <Mail className="w-5 h-5" />
                <span className="text-sm">Email coming soon</span>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-border pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-muted-foreground">
            &copy; 2026 Orvexa Interiors. All rights reserved.
          </p>
          <p className="text-sm text-muted-foreground">
            Hosted by Pinnacle
          </p>
        </div>
      </div>
    </footer>
  );
}
