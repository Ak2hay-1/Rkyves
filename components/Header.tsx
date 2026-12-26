"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import RkyvesLogo from "@/components/RkyvesLogo";
import { contactInfo, getTelUrl, navLinks } from "@/lib/constants";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      setOpen(false);
      buttonRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <header className="sticky top-0 z-50 bg-ink text-ice">
      <div className="mx-auto flex h-18 max-w-[80rem] items-center justify-between px-5 lg:h-21">
        <RkyvesLogo />

        <nav className="hidden items-center gap-9 lg:flex" aria-label="Main">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={current(link.href)}
              className="border-b-2 border-transparent py-1 text-[1.0625rem] hover:border-seam aria-[current=page]:border-lime"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-6 lg:flex">
          <a href={getTelUrl()} className="whitespace-nowrap text-[1.0625rem] hover:text-lime">
            {contactInfo.phone}
          </a>
          <Link href="/contact" className="btn btn-lime whitespace-nowrap px-5 py-2">
            Get in touch
          </Link>
        </div>

        <button
          ref={buttonRef}
          type="button"
          className="min-h-11 rounded-[3px] border-2 border-ice px-4 font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      <nav
        id="mobile-menu"
        aria-label="Main"
        hidden={!open}
        className="absolute inset-x-0 top-full border-y-2 border-seam bg-ink px-5 pb-6 lg:hidden"
      >
        <ul>
          {navLinks.map((link) => (
            <li key={link.href} className="border-b border-seam">
              <Link
                href={link.href}
                aria-current={current(link.href)}
                className="block py-4 font-display text-2xl font-semibold aria-[current=page]:text-lime"
                onClick={() => setOpen(false)}
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/contact"
          className="btn btn-lime mt-6 w-full"
          onClick={() => setOpen(false)}
        >
          Get in touch
        </Link>
        <a href={getTelUrl()} className="btn btn-outline mt-3 w-full">
          Call {contactInfo.phone}
        </a>
      </nav>
    </header>
  );
}
