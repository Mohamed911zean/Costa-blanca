import { FileText, ChevronDown, Star } from "lucide-react";
import { useEffect, useState } from "react";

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
  }
];

export function Hero({ onOrderClick, onReserveClick }: HeroProps) {
  const [index, setIndex] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setLoaded(true);

    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % heroSlides.length);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section 
      className="relative flex items-center justify-center overflow-hidden min-h-[100svh] bg-[#0d1b2a]"
    >

      {/* Background Carousel */}
      <div className="absolute inset-0">
        {heroSlides.map((slide, i) => (
          <div key={i} className="absolute inset-0">
            {/* Desktop Background */}
            <div
              className="absolute inset-0 bg-cover bg-center bg-no-repeat hidden md:block"
              style={{
                backgroundImage: `url('${slide.desktop}')`,
                opacity: i === index ? 1 : 0,
                transform: i === index ? "scale(1)" : "scale(1.03)",
                transition: "opacity 1.2s ease, transform 6s ease",
              }}
            />
            {/* Mobile Background */}
            <div
              className="absolute inset-0 bg-cover bg-[position:center_15%] bg-no-repeat block md:hidden"
              style={{
                backgroundImage: `url('${slide.mobile}')`,
                opacity: i === index ? 1 : 0,
                transform: i === index ? "scale(1)" : "scale(1.03)",
                transition: "opacity 1.2s ease, transform 6s ease",
              }}
            />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(to bottom, rgba(13,27,42,0.5) 0%, rgba(13,27,42,0.65) 40%, rgba(13,27,42,0.95) 100%)",
        }}
      />

      {/* Content */}
      <div
        className={`relative z-10 text-center px-5 max-w-4xl mx-auto transition-all duration-1000 ${
          loaded ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
        }`}
        style={{ paddingTop: "90px" }}
      >

        {/* Badge */}
        <div className="flex flex-col items-center gap-4 mb-6">
          <span className="cb-label text-white/70 tracking-widest text-xs font-bold uppercase">
            Cairo, Egypt · Est. 2018
          </span>

          <div className="flex items-center gap-2 px-3 py-1 rounded-full border border-white/20 bg-white/5 backdrop-blur-sm text-white text-sm">
            <Star size={14} fill="currentColor" className="text-[#FFC864]" />
            <span className="font-medium">4.9</span>
            <span className="opacity-70">Premium Dining Experience</span>
          </div>
        </div>

        {/* Title */}
        <h1
          style={{
            fontFamily: "var(--font-heading)",
            fontSize: "clamp(3.4rem, 8vw, 6.2rem)",
            fontWeight: 600,
            color: "var(--cb-ivory)",
            lineHeight: 1.05,
            letterSpacing: "-0.02em",
          }}
        >
          Costa Blanca
        </h1>

        <p
          style={{
            fontFamily: "var(--font-heading)",
            color: "var(--cb-sand, #FFC864)",
            fontStyle: "italic",
            marginBottom: "1.5rem",
          }}
        >
          Restaurant & Lounge
        </p>

        <div className="w-12 h-0.5 bg-white/20 mx-auto mb-8" />

        <p
          style={{
            maxWidth: "560px",
            margin: "0 auto 3rem",
            color: "rgba(255,255,255,0.7)",
            lineHeight: 1.7,
          }}
        >
          Fresh Mediterranean cuisine, handcrafted cocktails & a refined coastal
          dining experience in Cairo.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button onClick={onReserveClick} className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#c25e40] hover:bg-[#a64e32] text-white transition-colors font-medium">
            Reserve Your Table
          </button>

          <a href="/menu.pdf" className="w-full sm:w-auto px-8 py-3.5 rounded-full border border-white/20 hover:bg-white/5 text-white transition-colors font-medium flex items-center justify-center gap-2">
            <FileText size={18} />
            Get the Menu
          </a>
        </div>

        <button
          onClick={onOrderClick}
          className="mt-12 flex flex-col items-center gap-2 mx-auto text-xs uppercase tracking-[0.2em] text-white/50 hover:text-white transition-colors"
        >
          Explore Menu
          <ChevronDown size={16} className="opacity-70 animate-bounce" />
        </button>
      </div>
    </section>
  );
}