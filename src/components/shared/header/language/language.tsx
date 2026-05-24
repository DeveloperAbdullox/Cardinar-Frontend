"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const languages = [
  {
    code: "ru",
    label: "Russian",
    flagSrc: "/flag.svg",     
  },
  {
    code: "uz",
    label: "Uzbek",
    flagSrc: "/uzbekistan.png", 
  },
];

export default function LanguageSwitcher() {
  const [selected, setSelected] = useState(languages[0]);
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} style={{ position: "relative", display: "inline-block" }} className="ml-[210px]">
      <button
        onClick={() => setOpen((v) => !v)}
        style={{
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "8px 16px",
          height: "40px",
          background: "#fff",
          border: "0.74px solid #E5E7EB",
          borderRadius: "37px",
          cursor: "pointer",
          fontSize: "14px",
          fontWeight: 500,
          color: "#111827",
          whiteSpace: "nowrap",
          minWidth: "126px",
          justifyContent: "space-between",
        }}
      >
        <span style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <Image
            src={selected.flagSrc}
            alt={selected.label}
            width={24}
            height={24}
            style={{ borderRadius: "50%", objectFit: "cover" }}
          />
          <span>{selected.label}</span>
        </span>
        <svg
          width="16"
          height="16"
          viewBox="0 0 16 16"
          fill="none"
          style={{
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s ease",
            flexShrink: 0,
          }}
        >
          <path
            d="M4 6l4 4 4-4"
            stroke="#6B7280"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open && (
        <div
          style={{
            position: "absolute",
            top: "calc(100% + 6px)",
            right: 0,
            background: "#fff",
            border: "0.74px solid #E5E7EB",
            borderRadius: "12px",
            boxShadow: "0 4px 16px rgba(0,0,0,0.08)",
            overflow: "hidden",
            zIndex: 1000,
            minWidth: "140px",
          }}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => {
                setSelected(lang);
                setOpen(false);
              }}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "10px",
                width: "100%",
                padding: "10px 16px",
                background: selected.code === lang.code ? "#F3F4F6" : "transparent",
                border: "none",
                cursor: "pointer",
                fontSize: "14px",
                fontWeight: selected.code === lang.code ? 600 : 400,
                color: "#111827",
                textAlign: "left",
                transition: "background 0.15s",
              }}
              onMouseEnter={(e) => {
                if (selected.code !== lang.code)
                  (e.currentTarget as HTMLButtonElement).style.background = "#F9FAFB";
              }}
              onMouseLeave={(e) => {
                if (selected.code !== lang.code)
                  (e.currentTarget as HTMLButtonElement).style.background = "transparent";
              }}
            >
              <Image
                src={lang.flagSrc}
                alt={lang.label}
                width={24}
                height={24}
                style={{ borderRadius: "50%", objectFit: "cover" }}
              />
              <span>{lang.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
