"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X, ChevronDown } from "lucide-react";

const navItems = [
  { label: "VACUUM CLEANERS", href: "/best/vacuum-cleaners" },
  { label: "MOPS & FLOOR CARE", href: "/best/mops-floor-care" },
  { label: "MICROFIBER & DUSTERS", href: "/best/microfiber-dusters" },
  { label: "SCRUB BRUSHES", href: "/best/scrub-brushes" },
  {
    label: "ORGANIZERS",
    href: "/best/drawer-cabinet-organizers",
    children: [
      { label: "Drawer & Cabinet", href: "/best/drawer-cabinet-organizers" },
      { label: "Laundry & Hampers", href: "/best/laundry-hampers" },
      { label: "Closet & Wardrobe", href: "/best/closet-organizers" },
    ],
  },
  { label: "GUIDES", href: "/guides" },
  { label: "ABOUT", href: "/about" },
];

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-[#e0e0e0]">
      <div className="max-w-7xl mx-auto px-4 md:px-6 flex items-center justify-between h-[64px]">
        <Link href="/" className="inline-flex items-center leading-none">
          <span
            className="font-serif font-bold text-[#1a1a1a]"
            style={{ fontStyle: "normal", fontSize: 20 }}
          >
            NeatHomeSpark
          </span>
        </Link>

        <nav className="hidden lg:flex items-center gap-6">
          {navItems.map((item) => (
            <div key={item.label} className="relative flex items-center">
              {item.children ? (
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === item.label ? null : item.label)}
                  className="inline-flex items-center gap-1 text-[12px] font-medium uppercase tracking-[0.08em] text-[#666666] hover:text-accent transition-colors leading-none"
                >
                  {item.label}
                  <ChevronDown size={14} />
                </button>
              ) : (
                <Link href={item.href} className="inline-flex items-center text-[12px] font-medium uppercase tracking-[0.08em] text-[#666666] hover:text-accent transition-colors leading-none">
                  {item.label}
                </Link>
              )}
              {item.children && openDropdown === item.label && (
                <div className="absolute top-full left-0 mt-2 bg-white border border-[#e8e8e8] rounded-[4px] py-2 min-w-[200px] shadow-none">
                  {item.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      onClick={() => setOpenDropdown(null)}
                      className="block px-4 py-2 text-sm text-[#333333] hover:text-accent hover:bg-[#f0f7f4]"
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </nav>

        <button
          className="lg:hidden text-[#111111]"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {mobileOpen && (
        <div className="lg:hidden border-t border-[#e0e0e0] bg-white">
          <nav className="flex flex-col px-4 py-2">
            {navItems.map((item) => (
              <div key={item.label} className="border-b border-[#e8e8e8] last:border-b-0">
                <Link
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="block py-3 text-sm font-medium text-[#111111]"
                >
                  {item.label}
                </Link>
                {item.children && (
                  <div className="pl-4 pb-2 flex flex-col gap-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.href}
                        href={child.href}
                        onClick={() => setMobileOpen(false)}
                        className="text-sm text-[#555555] py-1"
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
