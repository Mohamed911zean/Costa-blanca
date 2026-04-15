import { useState } from "react";
import { Calendar, Users, Clock, CheckCircle } from "lucide-react";

interface Table {
  id: string;
  number: number;
  seats: number;
  status: "available" | "booked";
  position: { x: number; y: number };
}

const tables: Table[] = [
  { id: "t1", number: 1, seats: 2, status: "available", position: { x: 8, y: 12 } },
  { id: "t2", number: 2, seats: 4, status: "available", position: { x: 30, y: 12 } },
  { id: "t3", number: 3, seats: 2, status: "booked",    position: { x: 55, y: 12 } },
  { id: "t4", number: 4, seats: 6, status: "available", position: { x: 76, y: 12 } },
  { id: "t5", number: 5, seats: 4, status: "available", position: { x: 8,  y: 47 } },
  { id: "t6", number: 6, seats: 4, status: "booked",    position: { x: 36, y: 47 } },
  { id: "t7", number: 7, seats: 4, status: "available", position: { x: 62, y: 47 } },
  { id: "t8", number: 8, seats: 8, status: "available", position: { x: 20, y: 77 } },
  { id: "t9", number: 9, seats: 2, status: "booked",    position: { x: 60, y: 77 } },
];

const TIME_SLOTS = [
  "12:00", "13:00", "14:00", "15:00",
  "18:00", "19:00", "20:00", "21:00", "22:00",
];

export function ReservationSection() {
  const [selectedTable, setSelectedTable] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    guests: "",
    name: "",
    phone: "",
    email: "",
    notes: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ date: "", time: "", guests: "", name: "", phone: "", email: "", notes: "" });
      setSelectedTable(null);
    }, 4000);
  };

  const selectedTableData = tables.find((t) => t.id === selectedTable);

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "11px 16px",
    borderRadius: "var(--radius-md)",
    background: "rgba(13,27,42,0.6)",
    border: "1px solid var(--cb-border-subtle)",
    color: "var(--cb-ivory)",
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-sm)",
    outline: "none",
    transition: "border-color 0.2s, box-shadow 0.2s",
    appearance: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "var(--text-xs)",
    letterSpacing: "0.1em",
    textTransform: "uppercase",
    color: "var(--cb-ivory-dim)",
    marginBottom: "6px",
    fontWeight: 500,
  };

  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "var(--cb-sand)";
    e.currentTarget.style.boxShadow = "0 0 0 3px rgba(201,169,110,0.12)";
  };
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "var(--cb-border-subtle)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <section
      id="reservations"
      className="cb-section"
      style={{ background: "var(--cb-sea-mid)" }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <span className="cb-label">Reservations</span>
          </div>
          <h2 className="cb-section-title mb-4">
            Reserve Your <em>Table</em>
          </h2>
          <p style={{ color: "var(--cb-ivory-dim)", maxWidth: "500px", margin: "0 auto" }}>
            Choose your preferred table from our floor plan, then complete your booking details below.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto items-start">
          {/* Floor Plan */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "var(--cb-sea-light)",
              border: "1px solid var(--cb-border-subtle)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            <h3
              style={{
                fontFamily: "var(--font-heading)",
                fontSize: "1.4rem",
                color: "var(--cb-ivory)",
                marginBottom: "1rem",
              }}
            >
              Interactive Floor Plan
            </h3>

            {/* Legend */}
            <div className="flex flex-wrap gap-5 mb-5 text-xs">
              {[
                { color: "var(--cb-sand)", label: "Available" },
                { color: "rgba(247,243,238,0.15)", label: "Booked" },
                { color: "var(--cb-terracotta)", label: "Selected" },
              ].map(({ color, label }) => (
                <div key={label} className="flex items-center gap-2">
                  <div
                    className="w-4 h-4 rounded"
                    style={{ background: color }}
                  />
                  <span style={{ color: "var(--cb-ivory-dim)" }}>{label}</span>
                </div>
              ))}
            </div>

            {/* Floor plan area */}
            <div
              className="relative rounded-xl"
              style={{
                height: "300px",
                background: "rgba(13,27,42,0.5)",
                border: "1px solid var(--cb-border-subtle)",
                overflow: "hidden",
              }}
            >
              {/* Room decorations */}
              <div style={{ position: "absolute", top: 8, left: "50%", transform: "translateX(-50%)", fontSize: "10px", color: "var(--cb-ivory-subtle)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                ── Window / Terrace ──
              </div>
              <div style={{ position: "absolute", bottom: 8, left: "50%", transform: "translateX(-50%)", fontSize: "10px", color: "var(--cb-ivory-subtle)", letterSpacing: "0.15em", textTransform: "uppercase" }}>
                ── Entrance ──
              </div>

              {tables.map((table) => {
                const isSelected = selectedTable === table.id;
                const isAvailable = table.status === "available";
                const size = table.seats >= 8 ? 68 : table.seats >= 6 ? 60 : table.seats >= 4 ? 56 : 48;

                return (
                  <button
                    key={table.id}
                    disabled={!isAvailable}
                    onClick={() => isAvailable && setSelectedTable(table.id === selectedTable ? null : table.id)}
                    style={{
                      position: "absolute",
                      left: `${table.position.x}%`,
                      top: `${table.position.y}%`,
                      width: `${size}px`,
                      height: `${size}px`,
                      borderRadius: table.seats >= 6 ? "50%" : "10px",
                      background: isSelected
                        ? "var(--cb-terracotta)"
                        : isAvailable
                        ? "rgba(201,169,110,0.20)"
                        : "rgba(247,243,238,0.06)",
                      border: `1.5px solid ${isSelected ? "var(--cb-terracotta)" : isAvailable ? "var(--cb-sand)" : "rgba(247,243,238,0.1)"}`,
                      color: isSelected ? "#fff" : isAvailable ? "var(--cb-sand)" : "var(--cb-ivory-subtle)",
                      cursor: isAvailable ? "pointer" : "not-allowed",
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      justifyContent: "center",
                      gap: "2px",
                      transition: "all 0.2s ease",
                      boxShadow: isSelected ? "var(--shadow-terra-glow)" : isAvailable ? "var(--shadow-sand-glow)" : "none",
                      opacity: isAvailable ? 1 : 0.5,
                      transform: isSelected ? "scale(1.08)" : "scale(1)",
                    }}
                    onMouseEnter={(e) => {
                      if (isAvailable && !isSelected) {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.30)";
                        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.06)";
                      }
                    }}
                    onMouseLeave={(e) => {
                      if (isAvailable && !isSelected) {
                        (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.20)";
                        (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
                      }
                    }}
                    aria-label={`Table ${table.number}, ${table.seats} seats, ${table.status}`}
                  >
                    <span style={{ fontSize: "11px", fontWeight: 700, lineHeight: 1 }}>T{table.number}</span>
                    <span style={{ fontSize: "9px", opacity: 0.8 }}>{table.seats}p</span>
                  </button>
                );
              })}
            </div>

            {/* Selected table info */}
            {selectedTableData && (
              <div
                className="mt-4 p-3 rounded-xl flex items-center gap-3"
                style={{
                  background: "rgba(201,169,110,0.08)",
                  border: "1px solid var(--cb-border)",
                }}
              >
                <CheckCircle size={18} style={{ color: "var(--cb-sand)", flexShrink: 0 }} />
                <p style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory)" }}>
                  <strong style={{ color: "var(--cb-sand)" }}>Table {selectedTableData.number}</strong> selected
                  {" "}— {selectedTableData.seats} seats
                </p>
              </div>
            )}
          </div>

          {/* Booking Form */}
          <div
            className="rounded-2xl p-6"
            style={{
              background: "var(--cb-sea-light)",
              border: "1px solid var(--cb-border-subtle)",
              boxShadow: "var(--shadow-card)",
            }}
          >
            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-16 text-center gap-4">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-2"
                  style={{ background: "rgba(201,169,110,0.12)", border: "2px solid var(--cb-sand)" }}
                >
                  <CheckCircle size={32} style={{ color: "var(--cb-sand)" }} />
                </div>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.8rem",
                    color: "var(--cb-ivory)",
                  }}
                >
                  Reservation Confirmed!
                </h4>
                <p style={{ color: "var(--cb-ivory-dim)", fontSize: "var(--text-sm)" }}>
                  A confirmation will be sent to your email. We look forward to welcoming you!
                </p>
              </div>
            ) : (
              <>
                <h3
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "1.4rem",
                    color: "var(--cb-ivory)",
                    marginBottom: "1.5rem",
                  }}
                >
                  Booking Details
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label style={labelStyle}>
                        <span className="flex items-center gap-2">
                          <Calendar size={12} style={{ color: "var(--cb-sand)" }} />
                          Date
                        </span>
                      </label>
                      <input
                        type="date"
                        required
                        value={formData.date}
                        onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                        style={{ ...inputStyle }}
                        onFocus={focusInput}
                        onBlur={blurInput}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>
                        <span className="flex items-center gap-2">
                          <Clock size={12} style={{ color: "var(--cb-sand)" }} />
                          Time
                        </span>
                      </label>
                      <select
                        required
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        style={{ ...inputStyle, cursor: "pointer" }}
                        onFocus={focusInput}
                        onBlur={blurInput}
                      >
                        <option value="" style={{ background: "var(--cb-sea-mid)" }}>Select time</option>
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t} style={{ background: "var(--cb-sea-mid)" }}>{t}</option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>
                      <span className="flex items-center gap-2">
                        <Users size={12} style={{ color: "var(--cb-sand)" }} />
                        Guests
                      </span>
                    </label>
                    <select
                      required
                      value={formData.guests}
                      onChange={(e) => setFormData({ ...formData, guests: e.target.value })}
                      style={{ ...inputStyle, cursor: "pointer" }}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    >
                      <option value="" style={{ background: "var(--cb-sea-mid)" }}>Number of guests</option>
                      {[1,2,3,4,5,6,7,8].map(n => (
                        <option key={n} value={n} style={{ background: "var(--cb-sea-mid)" }}>
                          {n} {n === 1 ? "Guest" : "Guests"}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label style={labelStyle}>Full Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Your name"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      style={{ ...inputStyle }}
                      onFocus={focusInput}
                      onBlur={blurInput}
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label style={labelStyle}>Phone</label>
                      <input
                        type="tel"
                        required
                        placeholder="+20 1xx xxx xxxx"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        style={{ ...inputStyle }}
                        onFocus={focusInput}
                        onBlur={blurInput}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Email</label>
                      <input
                        type="email"
                        required
                        placeholder="your@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        style={{ ...inputStyle }}
                        onFocus={focusInput}
                        onBlur={blurInput}
                      />
                    </div>
                  </div>

                  <div>
                    <label style={labelStyle}>Special Requests (optional)</label>
                    <textarea
                      rows={2}
                      placeholder="Dietary requirements, special occasions…"
                      value={formData.notes}
                      onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                      style={{
                        ...inputStyle,
                        resize: "none",
                        lineHeight: 1.6,
                      } as React.CSSProperties}
                      onFocus={focusInput as unknown as React.FocusEventHandler<HTMLTextAreaElement>}
                      onBlur={blurInput as unknown as React.FocusEventHandler<HTMLTextAreaElement>}
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={!selectedTable}
                    className="w-full cb-btn-primary"
                    style={{
                      padding: "14px",
                      fontSize: "var(--text-sm)",
                      opacity: selectedTable ? 1 : 0.5,
                      cursor: selectedTable ? "pointer" : "not-allowed",
                      boxShadow: selectedTable ? "var(--shadow-terra-glow)" : "none",
                    }}
                  >
                    {selectedTable ? "Confirm Reservation" : "Please select a table first"}
                  </button>
                </form>
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
