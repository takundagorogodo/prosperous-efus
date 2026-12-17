"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const links = [
  { label: "Home", href: "/" },
  { label: "Articles", href: "/articles" },
  { label: "Interviews", href: "/interviews" },
  { label: "Achievements", href: "/achievements" },
  { label: "Campus", href: "/campus" },
  { label: "Events", href: "/events" },
  { label: "Videos", href: "/videos" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-silver bg-navy text-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex items-center justify-between py-3">
          <Link href="/" className="flex items-center gap-3">
            <Image
              src="/prosperous-efus-logo.png"
              alt=""
              width={1606}
              height={811}
              loading="eager"
              className="h-12 w-auto"
            />
            <span className="font-headline text-2xl">Prosperous EFUS</span>
          </Link>

          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="border border-silver px-3 py-1 lg:hidden"
          >
            {open ? "Close" : "Menu"}
          </button>
        </div>

        <nav
          className={`${open ? "flex" : "hidden"} flex-col gap-3 pb-4 lg:flex lg:flex-row lg:gap-6`}
        >
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setOpen(false)}
              className="hover:underline"
            >
              {link.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}