"use client";

import Link from "next/link";

const navLinks = [
  { label: "Katalog", href: "/katalog" },
  { label: "Konstruktor", href: "/konstruktor" },
  { label: "Qayerdan sotib olish?", href: "/manzillar" },
];

export default function FooterNav() {
  return (
    <div>
      <p style={labelStyle}>Информация</p>
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        {navLinks.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            style={linkStyle}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "#fff")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)")
            }
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}

const labelStyle: React.CSSProperties = {
  fontSize: "13px",
  color: "rgba(255,255,255,0.45)",
  marginBottom: "16px",
  fontWeight: 500,
  letterSpacing: "0.02em",
};

const linkStyle: React.CSSProperties = {
  fontSize: "14px",
  color: "rgba(255,255,255,0.75)",
  textDecoration: "none",
  transition: "color 0.15s",
};