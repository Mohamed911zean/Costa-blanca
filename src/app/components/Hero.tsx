import { useEffect, useState, useRef } from "react";
import { Phone, MessageCircle, CalendarCheck, ChevronDown, Star, Users, Clock, ShieldCheck } from "lucide-react";

interface HeroProps {
  onOrderClick: () => void;
  onReserveClick: () => void;
}

const heroSlides = [
  {
    desktop: "/assets/hero/476292691_122161251044345048_3046462485957074307_n.jpg",
    mobile: "/assets/hero/costa-blamca(mobile)png.png",
  },
  {
    desktop: "/assets/hero/471715139_17875975521233859_576955768373696382_n.jpg",
    mobile: "/assets/hero/img2-(mobile).png",
  },
];

const WHATSAPP_NUMBER = "20100682412"; 
const PHONE_NUMBER = "+20100682412";

export function Hero({ onOrderClick, onReserveClick }: HeroProps) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [stickyVisible, setStickyVisible] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Stagger the entrance animation slightly
    const t = setTimeout(() => setLoaded(true), 80);

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 5000);

    return () => {
      clearTimeout(t);
      clearInterval(interval);
    };
  }, []);

  // Show sticky bar once user scrolls past hero
  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setStickyVisible(!entry.isIntersecting),
      { threshold: 0.1 }
    );
    if (heroRef.current) observer.observe(heroRef.current);
    return () => observer.disconnect();
  }, []);

  const handleWhatsApp = () => {
    const msg = encodeURIComponent("Hi Costa Blanca! I'd like to place an order or make a reservation.");
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${msg}`, "_blank");
  };

  return (
    <>
      <section
        ref={heroRef}
        className="relative flex items-center justify-center overflow-hidden min-h-[100svh] bg-[#080f18]"
      >
        {/* ── Background Carousel ─────────────────────────────── */}
        <div className="absolute inset-0">
          {heroSlides.map((slide, i) => (
            <div key={i} className="absolute inset-0">
              <div
                className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block"
                style={{
                  backgroundImage: `url('${slide.desktop}')`,
                  opacity: i === index ? 1 : 0,
                  transform: i === index ? "scale(1.04)" : "scale(1)",
                  transition: "opacity 1.6s ease, transform 8s ease",
                }}
              />
              <div
                className="absolute inset-0 bg-cover bg-[position:center_15%] bg-no-repeat block md:hidden"
                style={{
                  backgroundImage: `url('${slide.mobile}')`,
                  opacity: i === index ? 1 : 0,
                  transform: i === index ? "scale(1.04)" : "scale(1)",
                  transition: "opacity 1.6s ease, transform 8s ease",
                }}
              />
            </div>
          ))}
        </div>

        {/* ── Multi-layer overlay for depth ───────────────────── */}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(8,15,24,0.55) 0%, rgba(8,15,24,0.35) 30%, rgba(8,15,24,0.70) 65%, rgba(8,15,24,0.97) 100%)",
          }}
        />
        {/* Subtle left vignette */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background: "linear-gradient(90deg, rgba(8,15,24,0.5) 0%, transparent 50%)",
          }}
        />

        {/* ── Content ─────────────────────────────────────────── */}
        <div
          className="relative z-10 w-full max-w-5xl mx-auto px-5 md:px-10 text-center md:text-left"
          style={{ paddingTop: "clamp(100px, 16vh, 140px)", paddingBottom: "clamp(80px, 12vh, 120px)" }}
        >
          {/* Location pill */}
          <div
            className={`inline-flex items-center gap-2 mb-5 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"}`}
            style={{ transitionDelay: "0ms" }}
          >
            <span
              className="flex items-center gap-2 px-3 py-1.5 rounded-full text-xs font-semibold uppercase tracking-widest"
              style={{
                background: "rgba(201,169,110,0.12)",
                border: "1px solid rgba(201,169,110,0.30)",
                color: "var(--cb-sand, #c9a96e)",
                letterSpacing: "0.16em",
              }}
            >
              <span
                className="w-1.5 h-1.5 rounded-full animate-pulse"
                style={{ background: "#4ade80" }}
              />
              Open Now · Sheikh Zayed
            </span>
          </div>

          {/* ── Primary Headline ─────────────────────────────── */}
          <h1
            className={`transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              transitionDelay: "80ms",
              fontFamily: "var(--font-heading, Georgia, serif)",
              fontSize: "clamp(2.6rem, 6.5vw, 5.2rem)",
              fontWeight: 600,
              color: "#f7f3ee",
              lineHeight: 1.08,
              letterSpacing: "-0.025em",
              maxWidth: "780px",
            }}
          >
            Reserve Your Table<br />
            <em style={{ color: "var(--cb-sand, #c9a96e)", fontStyle: "italic" }}>
              for an Unforgettable Evening
            </em>
          </h1>

          {/* ── Sub-headline ─────────────────────────────────── */}
          <p
            className={`mt-5 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              transitionDelay: "160ms",
              color: "rgba(247,243,238,0.65)",
              fontSize: "clamp(0.95rem, 2vw, 1.15rem)",
              lineHeight: 1.65,
              maxWidth: "520px",
            }}
          >
            Fresh Mediterranean cuisine · Premium grills · Handcrafted drinks.
            <br className="hidden sm:block" /> Experience the coast — right in the heart of Cairo.
          </p>

          {/* ── Trust indicators ─────────────────────────────── */}
          <div
            className={`flex flex-wrap items-center justify-center md:justify-start gap-4 mt-6 transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "240ms" }}
          >
            {/* Rating */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={13} fill="#c9a96e" style={{ color: "#c9a96e" }} />
                ))}
              </div>
              <span style={{ fontSize: "0.82rem", color: "rgba(247,243,238,0.75)", fontWeight: 500 }}>
                4.9 on Google
              </span>
            </div>

            <span style={{ width: "1px", height: "16px", background: "rgba(255,255,255,0.15)" }} />

            <div className="flex items-center gap-1.5">
              <Users size={13} style={{ color: "#c9a96e" }} />
              <span style={{ fontSize: "0.82rem", color: "rgba(247,243,238,0.75)" }}>
                500+ guests monthly
              </span>
            </div>

            <span style={{ width: "1px", height: "16px", background: "rgba(255,255,255,0.15)" }} />

            <div className="flex items-center gap-1.5">
              <ShieldCheck size={13} style={{ color: "#c9a96e" }} />
              <span style={{ fontSize: "0.82rem", color: "rgba(247,243,238,0.75)" }}>
                Instant confirmation
              </span>
            </div>
          </div>

          {/* ── Urgency strip ────────────────────────────────── */}
          <div
            className={`inline-flex items-center gap-2 mt-5 px-3.5 py-2 rounded-xl transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{
              transitionDelay: "300ms",
              background: "rgba(194,94,64,0.14)",
              border: "1px solid rgba(194,94,64,0.30)",
            }}
          >
            <Clock size={13} style={{ color: "#e07b5e" }} />
            <span style={{ fontSize: "0.78rem", color: "#e07b5e", fontWeight: 600, letterSpacing: "0.04em" }}>
              Limited tables available tonight — book now to secure your spot
            </span>
          </div>

          {/* ── CTA Row ──────────────────────────────────────── */}
          <div
            className={`flex flex-col sm:flex-row gap-3 mt-8 justify-center md:justify-start transition-all duration-700 ${loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"}`}
            style={{ transitionDelay: "380ms" }}
          >
            {/* PRIMARY: Reserve */}
            <button
              onClick={onReserveClick}
              className="group relative flex items-center justify-center gap-2.5 overflow-hidden rounded-full"
              style={{
                background: "var(--cb-terracotta, #c25e40)",
                color: "#fff",
                padding: "15px 34px",
                fontSize: "0.95rem",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                boxShadow: "0 8px 32px -6px rgba(194,94,64,0.55), 0 0 0 1px rgba(194,94,64,0.25)",
                letterSpacing: "0.02em",
                transition: "transform 0.2s, box-shadow 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = "translateY(-2px)";
                e.currentTarget.style.boxShadow = "0 14px 36px -6px rgba(194,94,64,0.65), 0 0 0 1px rgba(194,94,64,0.3)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = "translateY(0)";
                e.currentTarget.style.boxShadow = "0 8px 32px -6px rgba(194,94,64,0.55), 0 0 0 1px rgba(194,94,64,0.25)";
              }}
            >
              {/* shimmer sweep */}
              <span
                className="absolute inset-0 translate-x-[-110%] group-hover:translate-x-[110%] transition-transform duration-700"
                style={{ background: "linear-gradient(90deg, transparent, rgba(255,255,255,0.14), transparent)", pointerEvents: "none" }}
              />
              <CalendarCheck size={17} />
              Reserve Your Table
            </button>

            {/* SECONDARY: WhatsApp */}
            <button
              onClick={handleWhatsApp}
              className="group flex items-center justify-center gap-2.5 rounded-full"
              style={{
                background: "rgba(37,211,102,0.10)",
                border: "1.5px solid rgba(37,211,102,0.35)",
                color: "#25d366",
                padding: "15px 30px",
                fontSize: "0.95rem",
                fontWeight: 600,
                cursor: "pointer",
                letterSpacing: "0.02em",
                transition: "transform 0.2s, background 0.2s, border-color 0.2s",
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.background = "rgba(37,211,102,0.18)";
                e.currentTarget.style.borderColor = "rgba(37,211,102,0.6)";
                e.currentTarget.style.transform = "translateY(-2px)";
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.background = "rgba(37,211,102,0.10)";
                e.currentTarget.style.borderColor = "rgba(37,211,102,0.35)";
                e.currentTarget.style.transform = "translateY(0)";
              }}
            >
              {/* WhatsApp SVG */}
              <svg viewBox="0 0 24 24" width="17" height="17" fill="#25d366">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Order on WhatsApp
            </button>
          </div>

          {/* ── Scroll hint ──────────────────────────────────── */}
          <button
            onClick={onOrderClick}
            className={`mt-12 mx-auto md:mx-0 flex flex-col items-center gap-1.5 transition-all duration-700 ${loaded ? "opacity-100" : "opacity-0"}`}
            style={{
              transitionDelay: "520ms",
              background: "none",
              border: "none",
              cursor: "pointer",
              color: "rgba(247,243,238,0.35)",
              fontSize: "0.68rem",
              letterSpacing: "0.18em",
              textTransform: "uppercase",
              fontFamily: "var(--font-body, sans-serif)",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "rgba(247,243,238,0.65)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(247,243,238,0.35)")}
          >
            View Full Menu
            <ChevronDown size={14} className="animate-bounce" style={{ opacity: 0.6 }} />
          </button>
        </div>

        {/* ── Slide dots ───────────────────────────────────────── */}
        <div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 md:left-10 md:translate-x-0 flex items-center gap-2 z-20"
          style={{ bottom: "clamp(24px, 4vh, 40px)" }}
        >
          {heroSlides.map((_, i) => (
            <button
              key={i}
              onClick={() => setIndex(i)}
              style={{
                width: i === index ? "28px" : "8px",
                height: "8px",
                borderRadius: "99px",
                background: i === index ? "var(--cb-sand, #c9a96e)" : "rgba(255,255,255,0.25)",
                border: "none",
                cursor: "pointer",
                transition: "all 0.35s ease",
                padding: 0,
              }}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </section>

      {/* ── Mobile Sticky Bottom Bar ─────────────────────────────── */}
      <div
        className="md:hidden fixed bottom-0 left-0 right-0 z-40 transition-all duration-300"
        style={{
          transform: stickyVisible ? "translateY(0)" : "translateY(100%)",
          background: "rgba(8,15,24,0.97)",
          borderTop: "1px solid rgba(201,169,110,0.18)",
          backdropFilter: "blur(20px)",
          paddingBottom: "env(safe-area-inset-bottom, 0px)",
        }}
      >
        <div className="grid grid-cols-3 gap-px" style={{ background: "rgba(201,169,110,0.10)" }}>
          {/* Call */}
          <a
            href={`tel:${PHONE_NUMBER}`}
            className="flex flex-col items-center justify-center gap-1 py-3.5"
            style={{
              background: "rgba(8,15,24,0.97)",
              color: "rgba(247,243,238,0.75)",
              textDecoration: "none",
              fontSize: "0.68rem",
              fontWeight: 600,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              transition: "background 0.2s, color 0.2s",
            }}
            onTouchStart={(e) => (e.currentTarget.style.background = "rgba(201,169,110,0.08)")}
            onTouchEnd={(e) => (e.currentTarget.style.background = "rgba(8,15,24,0.97)")}
          >
            <Phone size={18} style={{ color: "#c9a96e" }} />
            Call Now
          </a>

          {/* WhatsApp — highlighted */}
          <button
            onClick={handleWhatsApp}
            className="flex flex-col items-center justify-center gap-1 py-3.5"
            style={{
              background: "rgba(37,211,102,0.08)",
              color: "#25d366",
              border: "none",
              cursor: "pointer",
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              transition: "background 0.2s",
            }}
            onTouchStart={(e) => (e.currentTarget.style.background = "rgba(37,211,102,0.18)")}
            onTouchEnd={(e) => (e.currentTarget.style.background = "rgba(37,211,102,0.08)")}
          >
            <svg viewBox="0 0 24 24" width="18" height="18" fill="#25d366">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
            </svg>
            WhatsApp
          </button>

          {/* Reserve */}
          <button
            onClick={onReserveClick}
            className="flex flex-col items-center justify-center gap-1 py-3.5"
            style={{
              background: "rgba(194,94,64,0.10)",
              color: "#e07b5e",
              border: "none",
              cursor: "pointer",
              fontSize: "0.68rem",
              fontWeight: 700,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              transition: "background 0.2s",
            }}
            onTouchStart={(e) => (e.currentTarget.style.background = "rgba(194,94,64,0.22)")}
            onTouchEnd={(e) => (e.currentTarget.style.background = "rgba(194,94,64,0.10)")}
          >
            <CalendarCheck size={18} style={{ color: "#c25e40" }} />
            Reserve
          </button>
        </div>
      </div>
    </>
  );
}