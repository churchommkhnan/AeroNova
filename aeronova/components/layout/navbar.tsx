"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Globe, LogIn, Menu, Plane } from "lucide-react";

const links = [
  { href: "/", label: "Home" },
  { href: "/flights/search", label: "Flights" },
  { href: "/hotels", label: "Hotels" },
  { href: "/travel-programs", label: "Packages" },
  { href: "/tracker", label: "Tracker" },
  { href: "/dashboard", label: "Dashboard" },
];

export function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#050917]/80 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between px-4 py-4 md:px-8">
        <Link href="/" className="heading-font flex items-center gap-2 text-xl font-semibold tracking-wide">
          <Plane className="h-5 w-5 text-sky-400" />
          AeroNova
        </Link>

        <nav className="hidden items-center gap-6 lg:flex">
          {links.map((link) => {
            const active = pathname === link.href;
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm transition ${active ? "text-sky-300" : "text-slate-300 hover:text-white"}`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <button className="glass hidden items-center gap-2 rounded-full px-3 py-1.5 text-xs md:flex">
            <Globe className="h-3.5 w-3.5 text-sky-300" />
            EN / USD
          </button>
          <Link href="/login" className="glass flex items-center gap-2 rounded-full px-4 py-2 text-sm">
            <LogIn className="h-4 w-4 text-sky-300" />
            Login
          </Link>
          <button className="glass rounded-full p-2 lg:hidden" aria-label="Open menu">
            <Menu className="h-4 w-4" />
          </button>
        </div>
      </div>
    </header>
  );
}
