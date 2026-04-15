import { X, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { MenuItem } from "./MenuSection";

interface CartItem extends MenuItem {
  quantity: number;
}

interface CartModalProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQuantity: (itemId: string, delta: number) => void;
  onRemoveItem: (itemId: string) => void;
  onCheckout: () => void;
}

export function CartModal({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout,
}: CartModalProps) {
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const tax = subtotal * 0.14; // 14% VAT Egypt
  const total = subtotal + tax;

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 z-50"
        style={{
          background: "rgba(13,27,42,0.80)",
          backdropFilter: "blur(6px)",
          animation: "fadeIn 0.2s ease",
        }}
      />

      {/* Drawer */}
      <div
        className="fixed right-0 top-0 h-full w-full sm:w-[420px] z-50 flex flex-col"
        style={{
          background: "var(--cb-sea-mid)",
          borderLeft: "1px solid var(--cb-border-subtle)",
          boxShadow: "-8px 0 40px rgba(0,0,0,0.4)",
          animation: "slideInRight 0.25s ease",
        }}
      >
        {/* Header */}
        <div
          className="flex items-center justify-between p-5"
          style={{
            background: "var(--cb-sea-light)",
            borderBottom: "1px solid var(--cb-border-subtle)",
          }}
        >
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-lg"
              style={{ background: "rgba(201,169,110,0.10)", border: "1px solid var(--cb-border)" }}
            >
              <ShoppingBag size={20} style={{ color: "var(--cb-sand)" }} />
            </div>
            <div>
              <h3 style={{ fontFamily: "var(--font-heading)", fontSize: "1.4rem", color: "var(--cb-ivory)", lineHeight: 1 }}>
                Your Order
              </h3>
              <p style={{ fontSize: "var(--text-xs)", color: "var(--cb-ivory-subtle)", marginTop: "2px" }}>
                {items.length} {items.length === 1 ? "item" : "items"}
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-lg transition-colors duration-200"
            style={{
              background: "rgba(247,243,238,0.06)",
              border: "1px solid var(--cb-border-subtle)",
              color: "var(--cb-ivory-dim)",
            }}
            onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-ivory)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(247,243,238,0.10)"; }}
            onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-ivory-dim)"; (e.currentTarget as HTMLButtonElement).style.background = "rgba(247,243,238,0.06)"; }}
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto p-4 space-y-3">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 py-16 text-center">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center"
                style={{ background: "rgba(247,243,238,0.05)", border: "1px solid var(--cb-border-subtle)" }}
              >
                <ShoppingBag size={28} style={{ color: "var(--cb-ivory-subtle)" }} />
              </div>
              <div>
                <p style={{ fontSize: "var(--text-base)", color: "var(--cb-ivory-dim)", marginBottom: "4px" }}>
                  Your cart is empty
                </p>
                <p style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-subtle)" }}>
                  Browse our menu and add your favourites
                </p>
              </div>
            </div>
          ) : (
            items.map((item) => (
              <div
                key={item.id}
                className="rounded-xl p-3 flex gap-3"
                style={{
                  background: "var(--cb-sea-light)",
                  border: "1px solid var(--cb-border-subtle)",
                }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-[72px] h-[72px] object-cover rounded-lg flex-shrink-0"
                  style={{ border: "1px solid var(--cb-border-subtle)" }}
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2 mb-1">
                    <h4
                      style={{
                        fontFamily: "var(--font-heading)",
                        fontSize: "1rem",
                        color: "var(--cb-ivory)",
                        lineHeight: 1.2,
                      }}
                      className="truncate"
                    >
                      {item.name}
                    </h4>
                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="p-1 rounded transition-colors duration-200 flex-shrink-0"
                      style={{ color: "var(--cb-ivory-subtle)", background: "none", border: "none" }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-terracotta)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-ivory-subtle)"; }}
                      aria-label={`Remove ${item.name}`}
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>

                  <p style={{ fontSize: "var(--text-sm)", color: "var(--cb-sand)", fontWeight: 600, marginBottom: "0.5rem" }}>
                    {(item.price * item.quantity).toLocaleString()} EGP
                  </p>

                  {/* Quantity controls */}
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onUpdateQuantity(item.id, -1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200"
                      style={{
                        background: "rgba(247,243,238,0.06)",
                        border: "1px solid var(--cb-border-subtle)",
                        color: "var(--cb-ivory-dim)",
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(247,243,238,0.10)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(247,243,238,0.06)"; }}
                      aria-label="Decrease quantity"
                    >
                      <Minus size={12} />
                    </button>
                    <span style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--cb-ivory)", minWidth: "20px", textAlign: "center" }}>
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => onUpdateQuantity(item.id, 1)}
                      className="w-7 h-7 rounded-lg flex items-center justify-center transition-colors duration-200"
                      style={{
                        background: "rgba(201,169,110,0.15)",
                        border: "1px solid var(--cb-border)",
                        color: "var(--cb-sand)",
                      }}
                      onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.25)"; }}
                      onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.15)"; }}
                      aria-label="Increase quantity"
                    >
                      <Plus size={12} />
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer — order summary */}
        {items.length > 0 && (
          <div
            className="p-5"
            style={{
              background: "var(--cb-sea-light)",
              borderTop: "1px solid var(--cb-border-subtle)",
            }}
          >
            <div className="space-y-2 mb-4">
              <div className="flex justify-between" style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)" }}>
                <span>Subtotal</span>
                <span>{subtotal.toLocaleString()} EGP</span>
              </div>
              <div className="flex justify-between" style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)" }}>
                <span>VAT (14%)</span>
                <span>{Math.round(tax).toLocaleString()} EGP</span>
              </div>
              <div
                className="flex justify-between pt-2"
                style={{
                  fontSize: "1.1rem",
                  fontFamily: "var(--font-heading)",
                  color: "var(--cb-ivory)",
                  fontWeight: 600,
                  borderTop: "1px solid var(--cb-border-subtle)",
                  paddingTop: "0.75rem",
                }}
              >
                <span>Total</span>
                <span style={{ color: "var(--cb-sand)" }}>{Math.round(total).toLocaleString()} EGP</span>
              </div>
            </div>

            <button
              onClick={onCheckout}
              className="w-full cb-btn-primary"
              style={{ padding: "14px" }}
            >
              Place Order
            </button>
          </div>
        )}
      </div>

      <style>{`
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes slideInRight { from { transform: translateX(100%); } to { transform: translateX(0); } }
      `}</style>
    </>
  );
}
