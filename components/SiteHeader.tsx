"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  HiMenu,
  HiX,
  HiArrowRight,
} from "react-icons/hi";
import { MdPsychology } from "react-icons/md";

export default function SiteHeader() {
  const [open, setOpen] = useState(false);
  
  const getHref = (path: string) => path;
  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-200 bg-white/80 backdrop-blur">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 lg:px-6">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-grid h-9 w-9 place-items-center rounded-xl bg-slate-900 text-white">
            <MdPsychology className="h-5 w-5" />
          </span>
          <div className="leading-tight">
            <p className="text-base font-semibold tracking-tight">CalmCheck</p>
            <p className="text-xs text-slate-500">
              Your mental wellbeing companion
            </p>
          </div>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <nav className="flex items-center gap-8">
          <HeaderLink href={getHref('/')}>Home</HeaderLink>
          <HeaderLink href={getHref('/about')}>About</HeaderLink>
          <HeaderLink href={getHref('/articles')}>Articles</HeaderLink>
          <Link
            href={getHref('/assessment')}
            className="group inline-flex items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-800"
          >
            Start Assessment{" "}
            <HiArrowRight className="h-4 w-4 transition group-hover:translate-x-0.5" />
          </Link>
          </nav>
        </div>

        <button
          aria-label="Toggle menu"
          className="md:hidden"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <HiX className="h-6 w-6" /> : <HiMenu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <div className="md:hidden">
          <div className="mx-4 mb-4 space-y-2 rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
            <MobileLink href="/about" label="About" onClick={() => setOpen(false)} />
            <MobileLink href="/articles" label="Articles" onClick={() => setOpen(false)} />
            <MobileLink href="/contact" label="Get Help" onClick={() => setOpen(false)} />
            <Link
              href="/assessment"
              onClick={() => setOpen(false)}
              className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-medium text-white"
            >
              Start Assessment <HiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}

function HeaderLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      className="text-sm font-medium text-slate-700 transition hover:text-slate-900"
    >
      {children}
    </Link>
  );
}

function MobileLink({
  href,
  label,
  onClick,
}: {
  href: string;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className="block rounded-xl px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
    >
      {label}
    </Link>
  );
}
