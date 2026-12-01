
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Wind, Phone, Menu, X, ChevronRight } from "lucide-react";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About Us", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Why Choose Us", href: "/why-choose-us" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  // Close menu whenever the route changes
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-slate-100 bg-white shadow-sm">

      {/* MAIN NAVBAR */}
      <div className="mx-auto flex h-[68px] max-w-[1440px] items-center justify-between gap-3 px-4 sm:h-[76px] sm:px-6 lg:px-8">

        {/* LOGO */}
        <Link
          href="/"
          className="flex shrink-0 items-center gap-2"
          aria-label="CoolCare AC Service Home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-sky-50 text-[#0876b9] sm:h-12 sm:w-12">
            <Wind size={32} strokeWidth={2.2} />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-[19px] font-extrabold tracking-tight text-[#0876b9] sm:text-[23px]">
              CoolCare
            </span>
            <span className="mt-1 text-[9px] font-extrabold tracking-[2px] text-[#092c59] sm:text-[11px]">
              AC SERVICE
            </span>
          </div>
        </Link>

        {/* DESKTOP NAVIGATION */}
        <nav className="hidden items-center gap-5 xl:flex">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`relative whitespace-nowrap py-2 text-[13px] font-semibold transition-colors duration-200 ${
                  active
                    ? "text-[#0876b9] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#0876b9]"
                    : "text-slate-600 hover:text-[#0876b9]"
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* RIGHT ACTIONS */}
        <div className="flex shrink-0 items-center gap-2">

          {/* CALL BUTTON */}
          <a
            href="tel:6388639424"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-md bg-[#0876b9] px-3 text-xs font-bold text-white transition hover:bg-[#075b9c] sm:h-11 sm:px-4 sm:text-sm"
          >
            <Phone size={16} />
            <span className="hidden min-[380px]:inline">
              63886 39424
            </span>
            <span className="min-[380px]:hidden">
              Call
            </span>
          </a>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            className="flex h-10 w-10 items-center justify-center rounded-md border border-slate-200 bg-white text-[#092c59] transition hover:bg-slate-50 xl:hidden"
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>
      </div>

      {/* MOBILE / TABLET NAVIGATION */}
      <div
        id="mobile-navigation"
        className={`overflow-hidden border-t border-slate-100 bg-white transition-all duration-300 ease-in-out xl:hidden ${
          menuOpen
            ? "max-h-[420px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
        aria-hidden={!menuOpen}
      >
        <nav className="mx-auto max-w-[1440px] px-4 py-3 sm:px-6">
          {navLinks.map((link) => {
            const active = pathname === link.href;

            return (
              <Link
                key={link.href}
                href={link.href}
                tabIndex={menuOpen ? 0 : -1}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-12 items-center justify-between border-b border-slate-100 px-3 text-sm font-semibold transition last:border-0 ${
                  active
                    ? "rounded-md bg-sky-50 text-[#0876b9]"
                    : "text-slate-700 hover:bg-slate-50 hover:text-[#0876b9]"
                }`}
              >
                {link.name}

                <ChevronRight
                  size={17}
                  className={active ? "text-[#0876b9]" : "text-slate-400"}
                />
              </Link>
            );
          })}

          {/* MOBILE CONTACT INFORMATION */}
          <div className="mt-3 rounded-md bg-[#f0f7fc] p-3">
            <p className="text-xs text-slate-500">
              Need professional AC service?
            </p>

            <a
              href="tel:6388639424"
              className="mt-1 inline-flex items-center gap-2 text-sm font-bold text-[#0876b9]"
            >
              <Phone size={15} />
              63886 39424
            </a>
          </div>
        </nav>
      </div>
    </header>
  );
}
