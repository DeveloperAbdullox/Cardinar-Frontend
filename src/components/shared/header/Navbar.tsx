"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";

type DropdownItem = {
  label: string;
  href: string;
};

type NavItem = {
  label: string;
  href?: string;
  dropdown?: DropdownItem[];
};

const navItems: NavItem[] = [
  {
    label: "Katalog",
    dropdown: [
      { label: "Avochexlar", href: "/katalog/avochexlar" },
      { label: "Poliklar", href: "/katalog/poliklar" },
      { label: "Nakidki na torpedu", href: "/katalog/nakidki" },
    ],
  },
  {
    label: "Konstruktor",
    dropdown: [
      { label: "Konstruktor chexlov", href: "/konstruktor/chexlov" },
      { label: "Konstruktor polikov", href: "/konstruktor/polikov" },
    ],
  },
  {
    label: "Manzillar",
    href: "/manzillar",
  },
  {
    label: "Kontaktlar",
    href: "/kontaktlar",
  },
];

export default function Navbar() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenIndex(null);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav ref={navRef} className="w-full bg-[#111111] sticky top-0 z-[100] ">
      <div className="max-w-[1280px] mx-auto px-6 flex items-center gap-3 h-[52px] ml-[640px]">
        {navItems.map((item, i) => (
          <div key={i} className="relative text-sm">
            {item.dropdown ? (
              <button
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                className={`flex items-center gap-[6px] padding px-4 py-2 bg-transparent border-none cursor-pointer text-sm font-medium rounded-md whitespace-nowrap transition-colors duration-150 ${
                  openIndex === i ? "text-white" : "text-white/75 hover:text-white"
                }`}
              >
                {item.label}
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 14 14"
                  fill="none"
                  className={`flex-shrink-0 transition-transform duration-200 ${
                    openIndex === i ? "rotate-180" : "rotate-0"
                  }`}
                >
                  <path
                    d="M3 5l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>
            ) : (
              <Link
                href={item.href!}
                className="flex items-center px-4 py-2 text-sm font-medium text-white/75 no-underline rounded-md whitespace-nowrap transition-colors duration-150 hover:text-white"
              >
                {item.label}
              </Link>
            )}

            {/* Dropdown menu */}
            {item.dropdown && openIndex === i && (
              <div className="absolute top-[100%] mt-2 left-0 bg-white border border-gray-200 rounded-[10px] shadow-[0_8px_24px_rgba(0,0,0,0.12)] overflow-hidden z-[200] min-w-[200px]">
                {item.dropdown.map((sub, j) => (
                  <Link
                    key={j}
                    href={sub.href}
                    onClick={() => setOpenIndex(null)}
                    className={`flex items-center gap-[10px] px-[18px] py-[11px] text-sm text-gray-900 no-underline transition-colors duration-120 hover:bg-gray-50 ${
                      j < item.dropdown!.length - 1 ? "border-b border-gray-100" : "border-none"
                    }`}
                  >
                    {/* Checkmark placeholder */}
                    <span className="w-4 flex-shrink-0" />
                    {sub.label}
                  </Link>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </nav>
  );
}