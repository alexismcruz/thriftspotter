"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Browse" },
  { href: "/shop-online", label: "Shop Online" },
  { href: "/advertise", label: "Advertise", highlight: true },
  { href: "/blog", label: "Blog" },
  { href: "/about", label: "About" },
];

/** Hamburger menu for small screens; the desktop nav is hidden below md. */
export default function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close the menu whenever the route changes.
  useEffect(() => setOpen(false), [pathname]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        aria-label={open ? "Close menu" : "Open menu"}
        className="w-10 h-10 -mr-2 flex items-center justify-center rounded-lg text-stone-700 hover:bg-stone-100 transition-colors"
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <nav
          id="mobile-nav-panel"
          className="absolute left-0 right-0 top-full z-50 bg-white border-b border-stone-200 shadow-lg"
        >
          <ul className="max-w-6xl mx-auto px-4 py-2">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className={`block py-3 text-base border-b border-stone-100 last:border-0 ${
                    l.highlight ? "text-brand-600 font-semibold" : "text-stone-700"
                  }`}
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
