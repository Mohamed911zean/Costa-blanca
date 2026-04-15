import { MapPin, Phone, Mail, Clock, Instagram, Facebook } from "lucide-react";
import { FileText } from "lucide-react";

export function Footer() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <footer
      style={{
        background: "var(--cb-deep-sea)",
        borderTop: "1px solid var(--cb-border-subtle)",
        paddingTop: "4rem",
        paddingBottom: "2rem",
      }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand column */}
          <div className="lg:col-span-1">
            <div className="mb-4">
              <h3
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.8rem",
                  fontWeight: 600,
                  color: "var(--cb-ivory)",
                  lineHeight: 1.1,
                  marginBottom: "4px",
                }}
              >
                Costa Blanca
              </h3>
              <p
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.7rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--cb-sand)",
                }}
              >
                Restaurant & Lounge
              </p>
            </div>
            <p
              style={{
                fontSize: "var(--text-sm)",
                color: "var(--cb-ivory-dim)",
                lineHeight: 1.75,
                marginBottom: "1.25rem",
                maxWidth: "260px",
              }}
            >
              Fresh Mediterranean cuisine, handcrafted drinks, and warm coastal hospitality — right in the heart of Cairo.
            </p>

            {/* Social */}
            <div className="flex gap-2">
              {[
                { icon: Instagram, href: "https://instagram.com", label: "Instagram" },
                { icon: Facebook, href: "https://facebook.com", label: "Facebook" },
              ].map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg transition-all duration-200"
                  style={{
                    background: "rgba(247,243,238,0.06)",
                    border: "1px solid var(--cb-border-subtle)",
                    color: "var(--cb-ivory-dim)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(201,169,110,0.12)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--cb-sand)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--cb-border)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(247,243,238,0.06)";
                    (e.currentTarget as HTMLAnchorElement).style.color = "var(--cb-ivory-dim)";
                    (e.currentTarget as HTMLAnchorElement).style.borderColor = "var(--cb-border-subtle)";
                  }}
                  aria-label={label}
                >
                  <Icon size={17} />
                </a>
              ))}
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-xs)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--cb-sand)",
                marginBottom: "1rem",
                fontWeight: 600,
              }}
            >
              Navigation
            </h4>
            <ul className="space-y-2.5">
              {[
                { label: "Our Menu", id: "menu" },
                { label: "Reserve a Table", id: "reservations" },
                { label: "Gallery", id: "gallery" },
                { label: "Customer Reviews", id: "testimonials" },
                { label: "Find Us", id: "locations" },
              ].map(({ label, id }) => (
                <li key={id}>
                  <button
                    onClick={() => scrollToSection(id)}
                    style={{
                      fontFamily: "var(--font-body)",
                      fontSize: "var(--text-sm)",
                      color: "var(--cb-ivory-dim)",
                      background: "none",
                      border: "none",
                      cursor: "pointer",
                      padding: 0,
                      transition: "color 0.2s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
                    onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-ivory-dim)")}
                  >
                    {label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Branches */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-xs)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--cb-sand)",
                marginBottom: "1rem",
                fontWeight: 600,
              }}
            >
              Our Branches
            </h4>
            <div className="space-y-4">
              {[
                {
                  name: "Zamalek",
                  address: "26 Shagaret El Dor St",
                  phone: "+20 2 2735 8900",
                },
                {
                  name: "Arkan Plaza",
                  address: "Sheikh Zayed, Giza",
                  phone: "+20 2 3854 7100",
                },
              ].map((branch) => (
                <div key={branch.name}>
                  <p
                    style={{
                      fontSize: "var(--text-sm)",
                      fontWeight: 600,
                      color: "var(--cb-ivory)",
                      marginBottom: "4px",
                    }}
                  >
                    {branch.name}
                  </p>
                  <div className="flex items-start gap-2 mb-1">
                    <MapPin size={12} className="flex-shrink-0 mt-0.5" style={{ color: "var(--cb-sand)" }} />
                    <p style={{ fontSize: "0.8rem", color: "var(--cb-ivory-dim)" }}>{branch.address}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Phone size={12} className="flex-shrink-0" style={{ color: "var(--cb-sand)" }} />
                    <a
                      href={`tel:${branch.phone}`}
                      style={{ fontSize: "0.8rem", color: "var(--cb-ivory-dim)", transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-ivory-dim)")}
                    >
                      {branch.phone}
                    </a>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact & Hours */}
          <div>
            <h4
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-xs)",
                letterSpacing: "0.14em",
                textTransform: "uppercase",
                color: "var(--cb-sand)",
                marginBottom: "1rem",
                fontWeight: 600,
              }}
            >
              Contact & Hours
            </h4>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Mail size={14} className="flex-shrink-0" style={{ color: "var(--cb-sand)" }} />
                <a
                  href="mailto:info@costablanca.eg"
                  style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)", transition: "color 0.2s" }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
                  onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-ivory-dim)")}
                >
                  info@costablanca.eg
                </a>
              </div>
              <div className="flex items-start gap-2">
                <Clock size={14} className="flex-shrink-0 mt-0.5" style={{ color: "var(--cb-sand)" }} />
                <div style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)" }}>
                  <p>Daily: 11:00 AM – 12:00 AM</p>
                </div>
              </div>

              {/* Menu PDF */}
              <a
                href="/menu-cost-blanca.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-4"
                style={{
                  fontSize: "var(--text-sm)",
                  color: "var(--cb-sand)",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand-light)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
              >
                <FileText size={14} />
                Download Menu PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3"
          style={{ borderTop: "1px solid var(--cb-border-subtle)" }}
        >
          <p style={{ fontSize: "var(--text-xs)", color: "var(--cb-ivory-subtle)" }}>
            © {new Date().getFullYear()} Costa Blanca Restaurant & Lounge. All rights reserved.
          </p>
          <p style={{ fontSize: "var(--text-xs)", color: "var(--cb-ivory-subtle)" }}>
            Cairo, Egypt
          </p>
        </div>
      </div>
    </footer>
  );
}
