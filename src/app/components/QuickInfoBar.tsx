import { Clock, Sparkles, UtensilsCrossed } from "lucide-react";

export function QuickInfoBar() {
  return (
    <section
      className="py-5 relative"
      style={{
        background: "var(--cb-sea-mid)",
        borderTop: "1px solid var(--cb-border-subtle)",
        borderBottom: "1px solid var(--cb-border-subtle)",
      }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 text-center sm:text-left">

          {/* Hours */}
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-lg flex-shrink-0"
              style={{ background: "rgba(201,169,110,0.10)", border: "1px solid var(--cb-border)" }}
            >
              <Clock size={17} style={{ color: "var(--cb-sand)" }} />
            </div>
            <div>
              <p style={{ fontSize: "var(--text-xs)", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--cb-ivory-subtle)", marginBottom: "2px" }}>
                Opening Hours
              </p>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory)", fontWeight: 500 }}>
                Daily: 11 AM – 12 AM
              </p>
            </div>
          </div>

          <div style={{ width: "1px", height: "36px", background: "var(--cb-border-subtle)" }} className="hidden sm:block" />

          {/* Today's Special */}
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-lg flex-shrink-0"
              style={{ background: "rgba(181,83,60,0.12)", border: "1px solid rgba(181,83,60,0.25)" }}
            >
              <Sparkles size={17} style={{ color: "var(--cb-terracotta)" }} />
            </div>
            <div>
              <p style={{ fontSize: "var(--text-xs)", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--cb-ivory-subtle)", marginBottom: "2px" }}>
                Today's Special
              </p>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--cb-sand)", fontWeight: 500 }}>
                Grilled Sea Bass · Chef's Signature
              </p>
            </div>
          </div>

          <div style={{ width: "1px", height: "36px", background: "var(--cb-border-subtle)" }} className="hidden sm:block" />

          {/* Dine in / Takeaway */}
          <div className="flex items-center gap-3">
            <div
              className="p-2 rounded-lg flex-shrink-0"
              style={{ background: "rgba(201,169,110,0.10)", border: "1px solid var(--cb-border)" }}
            >
              <UtensilsCrossed size={17} style={{ color: "var(--cb-sand)" }} />
            </div>
            <div>
              <p style={{ fontSize: "var(--text-xs)", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--cb-ivory-subtle)", marginBottom: "2px" }}>
                Experience
              </p>
              <p style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory)", fontWeight: 500 }}>
                Dine In · Takeaway · Delivery
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
