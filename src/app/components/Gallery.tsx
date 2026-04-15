import { useState } from "react";
// Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";
// Swiper modules (Added EffectCreative)
import { EffectCreative, Navigation, Pagination, Autoplay } from "swiper/modules";

// Swiper styles
import "swiper/css";
import "swiper/css/effect-creative"; // Imported creative CSS
import "swiper/css/navigation";
import "swiper/css/pagination";

const images = [
  "/assets/food-gallary/dinner.jpg",
  "/assets/food-gallary/beef-fliet.jpg",
  "/assets/food-gallary/rip-eye.jpg",
  "/assets/food-gallary/polo-insalata.jpg",
  "/assets/food-gallary/chicken.jpg",
  "/assets/food-gallary/shrimps.jpg",
  "/assets/food-gallary/french-toast.jpg",
  "/assets/food-gallary/lemonada.jpg",
];

const LABELS = [
  "Dinner Special",
  "Beef Filet",
  "Rib Eye",
  "Polo Insalata",
  "Grilled Chicken",
  "Shrimps",
  "French Toast",
  "Lemonade",
];

// Expand icon
const ExpandIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
  </svg>
);

export function Gallery() {
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <section className="py-24 overflow-hidden relative" style={{ background: "var(--cb-sea-mid, #0f172a)" }}>
      
      <style>{`
        /* --- MOBILE SWIPER STYLES (UNTOUCHED) --- */
        .mobile-swiper .swiper-pagination-bullet { background: rgba(255, 255, 255, 0.4); opacity: 1; transition: all 0.3s; margin: 0 6px !important; }
        .mobile-swiper .swiper-pagination-bullet-active { background: rgba(255, 200, 100, 0.9); width: 28px; border-radius: 8px; }

        /* --- DESKTOP CREATIVE SWIPER STYLES (NEW) --- */
        .desktop-creative-swiper {
          width: 550px; /* Fixed width for the center active slide */
          height: 450px;
          overflow: visible !important; /* Allows the fanned cards to bleed out */
        }
        
        .desktop-creative-slide { 
          border-radius: 24px;
          overflow: hidden;
          background: #000;
          box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.7);
        }

        /* External Desktop Pagination Dots */
        .desk-pagination { display: flex; justify-content: center; gap: 8px; }
        .desk-pagination .swiper-pagination-bullet { width: 10px; height: 10px; background: rgba(255,255,255,0.3); opacity: 1; margin: 0; cursor: pointer; transition: all 0.3s; }
        .desk-pagination .swiper-pagination-bullet-active { background: #FFC864; width: 32px; border-radius: 8px; }
      `}</style>

      {/* HEADER */}
      <div className="text-center mb-12 relative z-10 px-4">
        <span className="text-white/50 uppercase tracking-[0.2em] text-xs font-bold">Gallery</span>
        <h2 className="mt-3 text-4xl md:text-5xl font-serif text-white tracking-wide">
          A Cinematic <em className="text-white/80">Experience</em>
        </h2>
      </div>

      {/* ── DESKTOP CAROUSEL (NEW CREATIVE FANNED SHAPE) ── */}
      <div className="hidden md:flex flex-col items-center justify-center w-full max-w-[1400px] mx-auto relative z-10 pt-10">
        <Swiper
          modules={[EffectCreative, Navigation, Pagination, Autoplay]}
          effect={'creative'}
          grabCursor={true}
          loop={true}
          speed={800} // Smooth, slightly slower transition for elegance
          autoplay={{ delay: 4000, disableOnInteraction: false }}
          // Here is the magic 3D fanned shape:
          creativeEffect={{
            limitProgress: 3, // Shows up to 3 slides on each side
            prev: {
              shadow: true, // Swiper adds a dynamic dark overlay for depth
              translate: ['-115%', 0, -350], // Pushes left and back
              rotate: [0, 0, -6], // Tilts the card
              scale: 0.9,
            },
            next: {
              shadow: true,
              translate: ['115%', 0, -350], // Pushes right and back
              rotate: [0, 0, 6], // Tilts the card
              scale: 0.9,
            },
          }}
          navigation={{ prevEl: '.desk-prev', nextEl: '.desk-next' }}
          pagination={{ el: '.desk-pagination', clickable: true }}
          className="desktop-creative-swiper"
        >
          {images.map((img, i) => (
            <SwiperSlide key={i} className="desktop-creative-slide group">
              <img src={img} alt={LABELS[i]} className="w-full h-full object-cover transition-transform duration-700 group-[.swiper-slide-active]:scale-105" />
              
              {/* Overlay - Only visible on active center slide */}
              <div className="absolute inset-0 flex flex-col justify-end p-8 opacity-0 group-[.swiper-slide-active]:opacity-100 transition-opacity duration-500 delay-100"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 50%)" }}>
                
                <button
                  onClick={() => openLightbox(i)}
                  className="absolute top-6 right-6 bg-black/50 hover:bg-black/80 text-white p-3 rounded-full backdrop-blur-md transition-all duration-200 border border-white/20 hover:scale-110"
                  aria-label="View Fullscreen"
                >
                  <ExpandIcon />
                </button>
                <p className="text-white font-medium text-3xl tracking-wide drop-shadow-md">{LABELS[i]}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* EXTERNAL DESKTOP CONTROL BAR */}
        <div className="flex items-center gap-10 mt-16">
          <button className="desk-prev flex items-center justify-center w-12 h-12 rounded-full text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:-translate-x-1" aria-label="Previous">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 18l-6-6 6-6"/></svg>
          </button>
          
          <div className="desk-pagination flex items-center"></div>
          
          <button className="desk-next flex items-center justify-center w-12 h-12 rounded-full text-white bg-white/5 hover:bg-white/10 border border-white/10 transition-all hover:translate-x-1" aria-label="Next">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M9 18l6-6-6-6"/></svg>
          </button>
        </div>
      </div>

      {/* ── MOBILE CAROUSEL (STRICTLY UNTOUCHED) ── */}
      <div className="md:hidden pb-4">
        <Swiper
          modules={[Pagination, Autoplay]}
          grabCursor={true}
          centeredSlides={true}
          slidesPerView={1.2}
          spaceBetween={20}
          loop={true}
          pagination={{ clickable: true }}
          className="mobile-swiper w-full pb-14"
        >
          {images.map((img, i) => (
            <SwiperSlide key={i} className="rounded-2xl overflow-hidden relative shadow-xl" style={{ height: "400px" }}>
              <img src={img} alt={LABELS[i]} className="w-full h-full object-cover" />
              
              <div className="absolute inset-0 flex flex-col justify-end p-6"
                style={{ background: "linear-gradient(to top, rgba(0,0,0,0.8) 0%, transparent 50%)" }}>
                
                <button
                  onClick={() => openLightbox(i)}
                  className="absolute top-4 right-4 bg-black/40 active:bg-black/70 text-white p-2.5 rounded-full backdrop-blur-md border border-white/10"
                  aria-label="View Fullscreen"
                >
                  <ExpandIcon />
                </button>

                <p className="text-white font-medium text-xl tracking-wide">{LABELS[i]}</p>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      {/* ── LIGHTBOX (STRICTLY UNTOUCHED) ── */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black/95 backdrop-blur-md animate-in fade-in duration-300">
          
          <div className="absolute top-0 left-0 w-full p-6 flex justify-end z-50">
            <button
              onClick={() => setLightboxOpen(false)}
              className="w-10 h-10 flex items-center justify-center rounded-full text-white/70 hover:text-white bg-white/5 hover:bg-white/20 transition-colors border border-white/10"
              aria-label="Close"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
                <path d="M18 6L6 18M6 6l12 12" />
              </svg>
            </button>
          </div>

          <Swiper
            modules={[Navigation]}
            initialSlide={lightboxIndex}
            navigation={true}
            className="w-full h-full md:w-[85vw] md:h-[90vh] flex items-center justify-center"
          >
            {images.map((img, i) => (
              <SwiperSlide key={i} className="flex flex-col items-center justify-center p-4 h-full">
                <div className="relative flex items-center justify-center h-[70vh] w-full">
                  <img 
                    src={img} 
                    alt={LABELS[i]} 
                    className="max-h-full max-w-full object-contain rounded-xl drop-shadow-2xl select-none" 
                  />
                </div>
                <div className="mt-8 text-center">
                  <p className="text-white font-medium text-2xl tracking-widest uppercase">{LABELS[i]}</p>
                  <p className="text-white/50 text-sm tracking-widest font-mono mt-2">
                    {String(i + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
                  </p>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      )}
    </section>
  );
}