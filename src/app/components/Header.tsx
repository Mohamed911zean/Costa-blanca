import { useState, useEffect } from "react";
import { ShoppingCart, Menu, X, FileText } from "lucide-react";

interface HeaderProps {
  cartItemsCount: number;
  onCartClick: () => void;
}

const navLinks = [
  { label: "Menu", id: "menu" },
  { label: "Reserve", id: "reservations" },
  { label: "Gallery", id: "gallery" },
  { label: "Reviews", id: "testimonials" },
  { label: "Find Us", id: "locations" },
];

export function Header({ cartItemsCount, onCartClick }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 60);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      setIsMobileMenuOpen(false);
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? "py-3 header-scrolled" : "py-5"
      }`}
      style={{
        background: isScrolled
          ? "rgba(13, 27, 42, 0.96)"
          : "rgba(13, 27, 42, 0.30)",
        backdropFilter: isScrolled ? "blur(16px)" : "blur(4px)",
        borderBottom: isScrolled
          ? "1px solid rgba(201,169,110,0.12)"
          : "1px solid transparent",
      }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="flex items-center gap-3 group"
          >
            <div
              className="flex items-center justify-center w-10 h-10 rounded-full flex-shrink-0"
              style={{ border: "1.5px solid rgba(201,169,110,0.5)", background: "rgba(201,169,110,0.08)" }}
            >
              <span style={{ color: "var(--cb-sand)", fontSize: "18px", fontFamily: "var(--font-heading)", fontWeight: 600, lineHeight: 1 }}>C</span>
            </div>
            <div className="text-left">
              <span
                className="block leading-none"
                style={{
                  fontFamily: "var(--font-heading)",
                  fontSize: "1.35rem",
                  fontWeight: 600,
                  color: "var(--cb-ivory)",
                  letterSpacing: "0.02em",
                }}
              >
                Costa Blanca
              </span>
              <span
                className="block"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "0.65rem",
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "var(--cb-sand)",
                  opacity: 0.9,
                }}
              >
                Restaurant & Lounge
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className="nav-link"
                style={{
                  fontFamily: "var(--font-body)",
                  fontSize: "var(--text-sm)",
                  fontWeight: 500,
                  color: "var(--cb-ivory-dim)",
                  letterSpacing: "0.04em",
                  background: "none",
                  border: "none",
                  padding: "4px 0",
                  cursor: "pointer",
                  transition: "color var(--transition-base)",
                  position: "relative",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-ivory-dim)")}
              >
                {item.label}
              </button>
            ))}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-3">
            {/* Download Menu PDF */}
            <a
              href="/menu-cost-blanca.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cb-btn-secondary"
              style={{ padding: "10px 20px", fontSize: "0.8rem" }}
            >
              <FileText size={15} />
              View Menu
            </a>

            {/* Cart */}
            <button
              onClick={onCartClick}
              className="relative p-2.5 rounded-full transition-colors duration-200"
              id="cart-btn"
              style={{
                color: "var(--cb-ivory)",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid var(--cb-border-subtle)",
              }}
              onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(201,169,110,0.12)"; }}
              onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.06)"; }}
              aria-label="Open cart"
            >
              <ShoppingCart size={18} />
              {cartItemsCount > 0 && (
                <span
                  className="absolute -top-1 -right-1 text-xs text-white rounded-full w-5 h-5 flex items-center justify-center font-medium"
                  style={{ background: "var(--cb-terracotta)", fontSize: "11px" }}
                >
                  {cartItemsCount}
                </span>
              )}
            </button>

            {/* Reserve CTA */}
            <button
              onClick={() => scrollToSection("reservations")}
              className="cb-btn-primary"
              style={{ padding: "10px 24px", fontSize: "0.8rem" }}
            >
              Reserve Table
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-3">
            <button
              onClick={onCartClick}
              className="relative p-2"
              style={{ color: "var(--cb-ivory)" }}
              aria-label="Open cart"
            >
              <ShoppingCart size={20} />
              {cartItemsCount > 0 && (
                <span
                  className="absolute -top-0.5 -right-0.5 text-xs text-white rounded-full w-4 h-4 flex items-center justify-center"
                  style={{ background: "var(--cb-terracotta)", fontSize: "10px" }}
                >
                  {cartItemsCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              style={{ color: "var(--cb-ivory)" }}
              aria-label="Toggle mobile menu"
            >
              {isMobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div
            className="md:hidden mt-4 rounded-2xl overflow-hidden"
            style={{
              background: "rgba(13,27,42,0.98)",
              border: "1px solid var(--cb-border-subtle)",
              backdropFilter: "blur(20px)",
            }}
          >
            <div className="p-5 flex flex-col gap-1">
              {navLinks.map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className="text-left py-3 px-3 rounded-xl transition-colors duration-200"
                  style={{
                    fontFamily: "var(--font-body)",
                    fontSize: "var(--text-base)",
                    color: "var(--cb-ivory-dim)",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                  }}
                  onMouseEnter={(e) => { e.currentTarget.style.color = "var(--cb-sand)"; e.currentTarget.style.background = "rgba(201,169,110,0.06)"; }}
                  onMouseLeave={(e) => { e.currentTarget.style.color = "var(--cb-ivory-dim)"; e.currentTarget.style.background = "none"; }}
                >
                  {item.label}
                </button>
              ))}
              <div className="mt-3 pt-3 flex flex-col gap-2" style={{ borderTop: "1px solid var(--cb-border-subtle)" }}>
                <a
                  href="/menu-cost-blanca.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="cb-btn-secondary"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  <FileText size={16} />
                  Download Menu PDF
                </a>
                <button
                  onClick={() => scrollToSection("reservations")}
                  className="cb-btn-primary"
                  style={{ width: "100%" }}
                >
                  Reserve Table
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
