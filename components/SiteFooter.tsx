"use client";

import React from "react";
import Link from "next/link";
import { MdPsychology } from "react-icons/md";
import { FaGithub } from "react-icons/fa";

export default function SiteFooter() {
  const currentYear = new Date().getFullYear();
  
  // Helper function to render a list of links
  const renderLinks = (links: Array<{name: string, href: string}>) => (
    <ul className="mt-3 space-y-2 text-sm text-slate-600">
      {links.map((link) => (
        <li key={link.href}>
          <Link href={link.href} className="hover:underline">
            {link.name}
          </Link>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-10 lg:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2">
              <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-white">
                <MdPsychology className="h-5 w-5" />
              </span>
              <span className="text-base font-semibold">CalmCheck</span>
            </div>
            <p className="mt-3 text-sm text-slate-600">
              Your mental wellbeing companion
            </p>
            <div className="mt-3 flex items-center gap-3 text-sm text-slate-600">
              <FaGithub className="h-4 w-4" />
              <Link href="/privacy" className="hover:underline">
                Privacy Policy
              </Link>
              <span>•</span>
              <Link href="/terms" className="hover:underline">
                Terms of Service
              </Link>
            </div>
          </div>

          {/* Product Links */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">Product</h3>
            {renderLinks([
              { name: 'Features', href: '/features' },
              { name: 'Pricing', href: '/pricing' },
              { name: 'Testimonials', href: '/testimonials' }
            ])}
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">Company</h3>
            {renderLinks([
              { name: 'About', href: '/about' },
              { name: 'Blog', href: '/blog' },
              { name: 'Careers', href: '/careers' },
              { name: 'Contact', href: '/contact' }
            ])}
          </div>
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-slate-900">Legal</h3>
            {renderLinks([
              { name: 'Privacy', href: '/privacy' },
              { name: 'Terms', href: '/terms' },
              { name: 'Cookies', href: '/cookies' }
            ])}
          </div>
        </div>

        {/* Footer Bottom */}
        <div className="mt-10 border-t border-slate-200 pt-6 text-xs leading-relaxed text-slate-500">
          <p className="text-sm text-slate-500">
            &copy; {currentYear} CalmCheck. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
