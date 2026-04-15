import { useState } from "react";
import { Header } from "../components/Header";
import { Hero } from "../components/Hero";
import { QuickInfoBar } from "../components/QuickInfoBar";
import { MenuSection, MenuItem } from "../components/MenuSection";
import { ReservationSection } from "../components/ReservationSection";
import { Gallery } from "../components/Gallery";
import { Testimonials } from "../components/Testimonials";
import { LocationsSection } from "../components/LocationsSection";
import { Footer } from "../components/Footer";
import { ChatBot } from "../components/ChatBot";
import { CartModal } from "../components/CartModal";
import { toast } from "sonner";

interface CartItem extends MenuItem {
  quantity: number;
}

export function Home() {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const handleAddToCart = (item: MenuItem) => {
    setCartItems((prev) => {
      const existingItem = prev.find((i) => i.id === item.id);
      if (existingItem) {
        toast.success(`Added another ${item.name} to cart!`);
        return prev.map((i) =>
          i.id === item.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      toast.success(`${item.name} added to cart!`);
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  const handleUpdateQuantity = (itemId: string, delta: number) => {
    setCartItems((prev) => {
      return prev
        .map((item) => {
          if (item.id === itemId) {
            const newQuantity = item.quantity + delta;
            if (newQuantity <= 0) {
              toast.info(`${item.name} removed from cart`);
              return null;
            }
            return { ...item, quantity: newQuantity };
          }
          return item;
        })
        .filter((item): item is CartItem => item !== null);
    });
  };

  const handleRemoveItem = (itemId: string) => {
    const item = cartItems.find((i) => i.id === itemId);
    if (item) {
      toast.info(`${item.name} removed from cart`);
    }
    setCartItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleCheckout = () => {
    toast.success("Order placed successfully! Estimated delivery: 30-45 minutes");
    setCartItems([]);
    setIsCartOpen(false);
  };

  const handleOrderClick = () => {
    const menuSection = document.getElementById("menu");
    if (menuSection) {
      menuSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleReserveClick = () => {
    const reservationSection = document.getElementById("reservations");
    if (reservationSection) {
      reservationSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen">
      <Header
        cartItemsCount={totalItems}
        onCartClick={() => setIsCartOpen(true)}
      />

      <Hero onOrderClick={handleOrderClick} onReserveClick={handleReserveClick} />

      <QuickInfoBar />

      <MenuSection onAddToCart={handleAddToCart} />

      <ReservationSection />

      <Gallery />

      <Testimonials />

      <LocationsSection />

      <Footer />

      <ChatBot />

      <CartModal
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onCheckout={handleCheckout}
      />
    </div>
  );
}
