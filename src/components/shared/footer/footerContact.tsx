"use client";

const socialLinks = [
    {
      href: "https://t.me/cardinar_uz",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M21.8 2.6L2.4 10c-1.3.5-1.3 1.3-.2 1.6l4.9 1.5 1.9 5.8c.2.6.5.9.9.9.3 0 .6-.1.9-.4l2.6-2.5 5 3.7c.9.5 1.6.2 1.8-.8l3.2-15.1c.3-1.2-.5-1.8-1.6-1.1z"
            fill="#fff"
          />
        </svg>
      ),
    },
    {
      href: "https://facebook.com",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path
            d="M18 2h-3a5 5 0 00-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 011-1h3V2z"
            stroke="#fff"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      ),
    },
    {
      href: "https://instagram.com",
      icon: (
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <rect x="2" y="2" width="20" height="20" rx="5" stroke="#fff" strokeWidth="1.8" />
          <circle cx="12" cy="12" r="4" stroke="#fff" strokeWidth="1.8" />
          <circle cx="17.5" cy="6.5" r="1" fill="#fff" />
        </svg>
      ),
    },
  ];
  
  export default function FooterContact() {
    return (
      <div style={{ display: "flex", gap: "40px", flexWrap: "wrap" }}>
        <div>
          <p style={labelStyle}>Номер телефона</p>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {["(90) 920 20 20", "(90) 920 20 20", "(90) 920 20 20"].map((phone, i) => (
              <a
                key={i}
                href={`tel:${phone.replace(/\D/g, "")}`}
                style={linkStyle}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "#fff")
                }
                onMouseLeave={(e) =>
                  ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)")
                }
              >
                {phone}
              </a>
            ))}
          </div>
        </div>
  
        <div>
          <p style={labelStyle}>Почта</p>
          <a
            href="mailto:cardinarinfo@gmail.com"
            style={linkStyle}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "#fff")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLAnchorElement).style.color = "rgba(255,255,255,0.75)")
            }
          >
            cardinarinfo@gmail.com
          </a>
        </div>
  
        <div>
          <p style={labelStyle}>Адрес (офис)</p>
          <p style={{ ...linkStyle, lineHeight: "1.6", maxWidth: "180px" }}>
            р-он Мирабецкий, ул. Олбек 24, дом 5
          </p>
        </div>
  
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          {socialLinks.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              style={socialBtnStyle}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(255,255,255,0.15)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLAnchorElement).style.background =
                  "rgba(255,255,255,0.08)")
              }
            >
              {s.icon}
            </a>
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
    display: "block",
  };
  
  const socialBtnStyle: React.CSSProperties = {
    width: "40px",
    height: "40px",
    borderRadius: "50%",
    background: "rgba(255,255,255,0.08)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    cursor: "pointer",
    transition: "background 0.15s",
    textDecoration: "none",
  };