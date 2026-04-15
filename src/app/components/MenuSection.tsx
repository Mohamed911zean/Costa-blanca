import { useState } from "react";
import { Star, FileText } from "lucide-react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, A11y } from "swiper/modules";

// استيراد تنسيقات Swiper الأساسية وتنسيقات الـ FreeMode ضروري جداً
import "swiper/css";
import "swiper/css/free-mode";

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  rating: number;
  badge?: string;
}

// ─── Menu items derived from Costa Blanca menu ──────────────────────
const menuItems: MenuItem[] = [
  // ─── Starters ───────────────────────────────────────────────────
  {
    id: "s1",
    name: "Grilled Calamari",
    description: "Tender calamari rings, garlic aioli, lemon zest, fresh herbs",
    price: 89,
    category: "Starters",
    image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.8,
    badge: "Popular",
  },
  {
    id: "s2",
    name: "Bruschetta Classica",
    description: "Sourdough, vine tomatoes, basil, extra virgin olive oil, sea salt",
    price: 65,
    category: "Starters",
    image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.6,
  },
  {
    id: "s3",
    name: "Gambas al Ajillo",
    description: "Shell-on prawns, white wine, garlic, chilli, parsley butter",
    price: 145,
    category: "Starters",
    image: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.9,
    badge: "Chef's Pick",
  },
  // ─── Salads ─────────────────────────────────────────────────────
  {
    id: "sl1",
    name: "Fattoush Blanca",
    description: "Mixed greens, crisp tortilla chips, cucumber, radish, pomegranate dressing",
    price: 72,
    category: "Salads",
    image: "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.5,
  },
  {
    id: "sl2",
    name: "Niçoise Royale",
    description: "Seared tuna, green beans, olives, egg, anchovies, Dijon vinaigrette",
    price: 115,
    category: "Salads",
    image: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.7,
  },
  // ─── Mains ──────────────────────────────────────────────────────
  {
    id: "m1",
    name: "Sea Bass en Papillote",
    description: "Whole sea bass, Mediterranean vegetables, capers, white wine steam",
    price: 285,
    category: "Mains",
    image: "/assets/food-gallary/dinner.jpg",
    rating: 4.9,
    badge: "Chef's Pick",
  },
  {
    id: "m2",
    name: "Grilled Chicken Blanca",
    description: "Free-range chicken, za'atar rub, roast potatoes, tzatziki, lemon",
    price: 175,
    category: "Mains",
    image: "/assets/food-gallary/chicken.jpg",
    rating: 4.7,
  },
  {
    id: "m3",
    name: "Polo Insalata",
    description: "Warm chicken breast, arugula, cherry tomatoes, parmesan shavings",
    price: 145,
    category: "Mains",
    image: "/assets/food-gallary/polo-insalata.jpg",
    rating: 4.6,
  },
  // ─── Grills ─────────────────────────────────────────────────────
  {
    id: "g1",
    name: "Beef Filet Mignon",
    description: "220g premium beef tenderloin, truffle butter, seasonal vegetables",
    price: 385,
    category: "Grills",
    image: "/assets/food-gallary/beef-fliet.jpg",
    rating: 5.0,
    badge: "Best Seller",
  },
  {
    id: "g2",
    name: "Rip Eye Steak",
    description: "300g rib-eye, garlic herb butter, fries, house salad",
    price: 345,
    category: "Grills",
    image: "/assets/food-gallary/rip-eye.jpg",
    rating: 4.9,
  },
  {
    id: "g3",
    name: "Grilled Tiger Shrimp",
    description: "Jumbo tiger shrimp, citrus marinade, grilled corn, herb mayo",
    price: 255,
    category: "Grills",
    image: "/assets/food-gallary/shrimps.jpg",
    rating: 4.8,
    badge: "Popular",
  },
  // ─── Pasta ──────────────────────────────────────────────────────
  {
    id: "p1",
    name: "Spaghetti allo Scoglio",
    description: "Mixed seafood, cherry tomatoes, white wine, garlic, chilli",
    price: 195,
    category: "Pasta",
    image: "https://images.unsplash.com/photo-1563379926898-05f4575a45d8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600",
    rating: 4.8,
  },
  // ─── Desserts ───────────────────────────────────────────────────
  {
    id: "d1",
    name: "French Toast Caramelisé",
    description: "Brioche french toast, caramel sauce, vanilla gelato, fresh berries",
    price: 95,
    category: "Desserts",
    image: "/assets/food-gallary/french-toast.jpg",
    rating: 4.9,
    badge: "Popular",
  },
  {
    id: "d2",
    name: "Dinner Assiette",
    description: "Chef's dessert tasting platter — chocolate, panna cotta, sorbet",
    price: 145,
    category: "Desserts",
    image: "/assets/food-gallary/dinner2.jpg",
    rating: 4.8,
  },
  // ─── Drinks ─────────────────────────────────────────────────────
  {
    id: "dr1",
    name: "Signature Limonata",
    description: "Fresh lemon, mint, sparkling water, honey syrup",
    price: 65,
    category: "Drinks",
    image: "/assets/food-gallary/lemonada.jpg",
    rating: 4.7,
  },
  {
    id: "dr2",
    name: "Tropical Juice Blend",
    description: "Mango, pineapple, passion fruit, coconut water, lime",
    price: 72,
    category: "Drinks",
    image: "/assets/food-gallary/jucies.jpg",
    rating: 4.6,
  },
];

const categories = ["All", "Starters", "Salads", "Mains", "Grills", "Pasta", "Desserts", "Drinks"];

function MenuCard({ item }: { item: MenuItem }) {
  return (
    <div
      className="group rounded-2xl overflow-hidden transition-all duration-300 flex flex-row md:flex-col h-[140px] md:h-full transform-gpu"
      style={{
        background: "rgba(255,255,255,0.02)",
        border: "1px solid rgba(255,255,255,0.05)",
        boxShadow: "0 10px 40px -10px rgba(0,0,0,0.3)",
        backdropFilter: "blur(12px)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--cb-sand)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.04)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(255,255,255,0.05)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.background = "rgba(255,255,255,0.02)";
      }}
    >
      {/* Image */}
      <div className="relative md:h-[200px] w-[35%] md:w-full shrink-0 overflow-hidden">
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
          loading="lazy"
        />
        {/* Gradients */}
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-black/20 to-black/80 md:bg-gradient-to-t md:from-black/80 md:via-black/20 md:to-transparent opacity-80 md:opacity-60" />

        {/* Badge */}
        {item.badge && (
          <span
            className="absolute top-2 left-2 md:top-3 md:left-3 px-2 md:px-3 py-0.5 md:py-1 rounded-full text-[10px] md:text-xs font-semibold z-10 uppercase tracking-widest"
            style={{
              background: item.badge === "Chef's Pick" ? "var(--cb-terracotta)" : "var(--cb-sand)",
              color: item.badge === "Chef's Pick" ? "#fff" : "var(--cb-deep-sea)",
              boxShadow: "0 2px 10px rgba(0,0,0,0.3)"
            }}
          >
            {item.badge}
          </span>
        )}

        {/* Rating */}
        <div
          className="absolute bottom-2 left-2 md:bottom-3 md:left-auto md:right-3 flex items-center gap-1 px-1.5 md:px-2.5 py-0.5 md:py-1 rounded-full z-10"
          style={{
            background: "rgba(0,0,0,0.5)",
            backdropFilter: "blur(6px)",
            border: "1px solid rgba(255,255,255,0.1)",
          }}
        >
          <Star size={10} className="md:w-3 md:h-3" fill="#FFC864" style={{ color: "#FFC864" }} />
          <span className="text-[#FFC864] text-[10px] md:text-xs font-bold">
            {item.rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-3 md:p-5 flex flex-col flex-grow relative group-hover:bg-white/[0.01] transition-colors w-[65%] md:w-full">
        <div className="flex flex-col md:flex-row justify-between md:items-start mb-1 md:mb-3 gap-1 md:gap-2">
          <h3
            className="text-sm md:text-[1.2rem] font-semibold text-white leading-tight truncate md:whitespace-normal"
            style={{ fontFamily: "var(--font-heading)" }}
          >
            {item.name}
          </h3>
          <span
            className="text-[12px] md:text-[1rem] font-bold shrink-0 md:mt-0.5"
            style={{ color: "var(--cb-sand)" }}
          >
            {item.price} EGP
          </span>
        </div>

        <p className="text-[11px] md:text-sm text-white/50 mb-3 md:mb-5 line-clamp-3 md:line-clamp-4 flex-grow leading-snug">
          {item.description}
        </p>
      </div>
    </div>
  );
}

export function MenuSection() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredItems =
    activeCategory === "All"
      ? menuItems
      : menuItems.filter((item) => item.category === activeCategory);

  return (
    <section
      id="menu"
      className="cb-section"
      style={{ background: "var(--cb-deep-sea)" }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <span className="cb-label">Our Menu</span>
          </div>
          <h2 className="cb-section-title mb-4">
            Taste the <em>Mediterranean</em>
          </h2>
          <p
            style={{
              color: "var(--cb-ivory-dim)",
              maxWidth: "560px",
              margin: "0 auto 0.75rem",
              fontSize: "var(--text-base)",
            }}
          >
            Fresh ingredients, traditional recipes, and a coastal spirit — 
            every dish tells a story from the shores of the Mediterranean.
          </p>

          {/* Download Menu Button */}
          <div className="flex justify-center mt-5">
            <a
              href="/menu-cost-blanca.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="cb-btn-secondary"
              id="menu-download-btn"
            >
              <FileText size={16} />
              Download Full Menu PDF
            </a>
          </div>
        </div>

        {/* Category Tabs - تم تحديث هذا الجزء بالكامل */}
        <div className="mb-8 md:mb-12">
          <Swiper
            // إضافة الوحدات اللازمة
            modules={[FreeMode, A11y]}
            spaceBetween={8}
            // حاسم للسماح بعرض الشرائح بناءً على عرض المحتوى (whitespace-nowrap)
            slidesPerView="auto"
            // تفعيل السحب الحر لحركة ناعمة جداً وبدون قفزات (No snapping)
            freeMode={true}
            // تحسين تجربة المستخدم بسحب الماوس على الديسكتوب
            grabCursor={true}
            className="w-full"
            // إضافة padding أفقي داخل الـ Swiper container نفسه ليتماشى مع الـ container الخارجي
            style={{ paddingLeft: '20px', paddingRight: '20px' }} 
          >
            {categories.map((cat) => (
              // إضافة padding عمودي للـ slide حتى لا يتم قص الـ box-shadow الخاص بالأزرار
              <SwiperSlide key={cat} style={{ width: "auto" }} className="py-2">
                <button
                  onClick={() => setActiveCategory(cat)}
                  // تحسينات الأداء: duration-200 أسرع، transform-gpu لتسريع الأجهزة، will-change لإعلام المتصفح بالتغيير
                  className={`
                    px-5 py-2 md:px-7 md:py-2.5 rounded-full 
                    transition-all duration-200 transform-gpu will-change-transform
                    text-[13px] md:text-sm font-semibold tracking-wide whitespace-nowrap border
                    ${activeCategory === cat ? 'will-change-opacity' : ''}
                  `}
                  style={{
                    background: activeCategory === cat ? "var(--cb-sand)" : "rgba(255,255,255,0.03)",
                    color: activeCategory === cat ? "var(--cb-deep-sea)" : "rgba(255,255,255,0.6)",
                    borderColor: activeCategory === cat ? "var(--cb-sand)" : "rgba(255,255,255,0.08)",
                    // تبسيط الـ box-shadow على الموبايل لتحسين الأداء
                    boxShadow: activeCategory === cat ? "0 2px 10px rgba(255,200,100,0.15)" : "none",
                  }}
                >
                  {cat}
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-6">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}