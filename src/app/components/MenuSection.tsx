import { useState } from "react";
import { Plus, Star, FileText } from "lucide-react";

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

interface MenuSectionProps {
  onAddToCart: (item: MenuItem) => void;
}

/* ================================================================
   Menu items derived from Costa Blanca menu PDF analysis.
   Categories: Starters, Salads, Mains, Grills, Pasta, Desserts, Drinks
   ================================================================ */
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

function MenuCard({ item, onAddToCart }: { item: MenuItem; onAddToCart: (item: MenuItem) => void }) {
  return (
    <div
      className="group rounded-2xl overflow-hidden transition-all duration-300"
      style={{
        background: "var(--cb-sea-light)",
        border: "1px solid var(--cb-border-subtle)",
        boxShadow: "var(--shadow-card)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--cb-border)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(-4px)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-elevated)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--cb-border-subtle)";
        (e.currentTarget as HTMLDivElement).style.transform = "translateY(0)";
        (e.currentTarget as HTMLDivElement).style.boxShadow = "var(--shadow-card)";
      }}
    >
      {/* Image */}
      <div className="relative overflow-hidden" style={{ height: "220px" }}>
        <img
          src={item.image}
          alt={item.name}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
          loading="lazy"
        />
        {/* Dark bottom fade */}
        <div
          className="absolute inset-0"
          style={{ background: "linear-gradient(to top, rgba(13,27,42,0.6) 0%, transparent 60%)" }}
        />

        {/* Badge */}
        {item.badge && (
          <span
            className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-medium"
            style={{
              background: item.badge === "Chef's Pick" ? "var(--cb-terracotta)" : "rgba(201,169,110,0.90)",
              color: item.badge === "Chef's Pick" ? "#fff" : "var(--cb-deep-sea)",
              backdropFilter: "blur(4px)",
            }}
          >
            {item.badge}
          </span>
        )}

        {/* Rating */}
        <div
          className="absolute bottom-3 right-3 flex items-center gap-1 px-2.5 py-1 rounded-full"
          style={{
            background: "rgba(13,27,42,0.85)",
            backdropFilter: "blur(8px)",
            border: "1px solid rgba(201,169,110,0.25)",
          }}
        >
          <Star size={12} fill="var(--cb-sand)" style={{ color: "var(--cb-sand)" }} />
          <span style={{ color: "var(--cb-sand)", fontSize: "0.75rem", fontWeight: 600 }}>
            {item.rating.toFixed(1)}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2 gap-2">
          <h3
            style={{
              fontFamily: "var(--font-heading)",
              fontSize: "1.2rem",
              fontWeight: 600,
              color: "var(--cb-ivory)",
              lineHeight: 1.2,
            }}
          >
            {item.name}
          </h3>
          <span
            style={{
              fontFamily: "var(--font-body)",
              fontSize: "1rem",
              fontWeight: 600,
              color: "var(--cb-sand)",
              flexShrink: 0,
            }}
          >
            {item.price} EGP
          </span>
        </div>

        <p
          style={{
            fontSize: "var(--text-sm)",
            color: "var(--cb-ivory-dim)",
            lineHeight: 1.65,
            marginBottom: "1.25rem",
          }}
        >
          {item.description}
        </p>

        <button
          onClick={() => onAddToCart(item)}
          className="w-full cb-btn-primary"
          style={{ padding: "11px 20px", fontSize: "0.85rem" }}
        >
          <Plus size={16} />
          Add to Order
        </button>
      </div>
    </div>
  );
}

export function MenuSection({ onAddToCart }: MenuSectionProps) {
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

        {/* Category Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className="px-5 py-2.5 rounded-full transition-all duration-200 text-sm font-medium"
              style={{
                fontFamily: "var(--font-body)",
                background: activeCategory === cat ? "var(--cb-sand)" : "rgba(247,243,238,0.06)",
                color: activeCategory === cat ? "var(--cb-deep-sea)" : "var(--cb-ivory-dim)",
                border: activeCategory === cat
                  ? "1px solid var(--cb-sand)"
                  : "1px solid var(--cb-border-subtle)",
                fontWeight: activeCategory === cat ? 600 : 400,
                cursor: "pointer",
              }}
              onMouseEnter={(e) => {
                if (activeCategory !== cat) {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.10)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-sand)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--cb-border)";
                }
              }}
              onMouseLeave={(e) => {
                if (activeCategory !== cat) {
                  (e.currentTarget as HTMLButtonElement).style.background = "rgba(247,243,238,0.06)";
                  (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-ivory-dim)";
                  (e.currentTarget as HTMLButtonElement).style.borderColor = "var(--cb-border-subtle)";
                }
              }}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Menu Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredItems.map((item) => (
            <MenuCard key={item.id} item={item} onAddToCart={onAddToCart} />
          ))}
        </div>
      </div>
    </section>
  );
}
