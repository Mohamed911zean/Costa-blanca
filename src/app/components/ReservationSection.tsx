import { useState } from "react";
import { Calendar, Users, Clock, CheckCircle } from "lucide-react";

const TIME_SLOTS = [
  "12:00", "13:00", "14:00", "15:00",
  "16:00", "17:00", "18:00", "19:00", 
  "20:00", "21:00", "22:00",
];

export function ReservationSection() {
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
    }, 4000);
  };

  const inputStyle: React.CSSProperties = {
    width: "100%",
    padding: "16px 20px",
    borderRadius: "var(--radius-md)",
    background: "rgba(255,255,255,0.03)",
    border: "1px solid rgba(255,255,255,0.08)",
    color: "var(--cb-ivory)",
    fontFamily: "var(--font-body)",
    fontSize: "var(--text-sm)",
    outline: "none",
    transition: "all 0.3s ease",
    appearance: "none",
  };

  const labelStyle: React.CSSProperties = {
    display: "block",
    fontSize: "0.75rem",
    letterSpacing: "0.08em",
    textTransform: "uppercase",
    color: "var(--cb-ivory-dim)",
    marginBottom: "8px",
    fontWeight: 500,
  };

  const focusInput = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "var(--cb-sand)";
    e.currentTarget.style.background = "rgba(255,255,255,0.06)";
    e.currentTarget.style.boxShadow = "0 0 0 4px rgba(201,169,110,0.1)";
  };
  const blurInput = (e: React.FocusEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    e.currentTarget.style.borderColor = "rgba(255,255,255,0.08)";
    e.currentTarget.style.background = "rgba(255,255,255,0.03)";
    e.currentTarget.style.boxShadow = "none";
  };

  return (
    <section
      id="reservations"
      className="cb-section relative"
      style={{
        background: "var(--cb-deep-sea)",
        backgroundImage: "radial-gradient(circle at 50% 0%, rgba(201,169,110,0.05) 0%, transparent 60%)"
      }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <span className="cb-label">Reservations</span>
          </div>
          <h2 className="cb-section-title mb-4">
            Book a <em>Table</em>
          </h2>
          <p style={{ color: "var(--cb-ivory-dim)", maxWidth: "500px", margin: "0 auto" }}>
            Join us at Costa Blanca for an unforgettable culinary journey. 
            Reserve your table below and let us handle the rest.
          </p>
        </div>

        <div className="max-w-2xl mx-auto">
          {/* Booking Form Card */}
          <div
            className="rounded-3xl p-6 sm:p-10 relative overflow-hidden"
            style={{
              background: "rgba(255,255,255,0.02)",
              backdropFilter: "blur(20px)",
              border: "1px solid rgba(255,255,255,0.05)",
              boxShadow: "0 20px 40px -20px rgba(0,0,0,0.5)",
            }}
          >
            {/* Subtle glow effect behind form */}
            <div 
              className="absolute pointer-events-none opacity-30" 
              style={{
                top: "-10%", left: "-10%", width: "120%", height: "120%", 
                background: "radial-gradient(circle at 50% 50%, rgba(201,169,110,0.08) 0%, transparent 60%)"
              }} 
            />

            {isSubmitted ? (
              <div className="flex flex-col items-center justify-center py-20 text-center gap-5 relative z-10 animate-in fade-in zoom-in duration-500">
                <div
                  className="w-20 h-20 rounded-full flex items-center justify-center mb-2"
                  style={{ background: "rgba(201,169,110,0.12)", border: "2px solid var(--cb-sand)", boxShadow: "0 0 30px rgba(201,169,110,0.3)" }}
                >
                  <CheckCircle size={40} style={{ color: "var(--cb-sand)" }} />
                </div>
                <h4
                  style={{
                    fontFamily: "var(--font-heading)",
                    fontSize: "2rem",
                    color: "var(--cb-ivory)",
                    lineHeight: 1.1,
                  }}
                >
                  Reservation<br/><em className="text-[var(--cb-sand)]">Confirmed</em>
                </h4>
                <p style={{ color: "var(--cb-ivory-dim)", fontSize: "var(--text-sm)", maxWidth: "340px", lineHeight: 1.6 }}>
                  A confirmation has been sent to your email. We look forward to welcoming you!
                </p>
              </div>
            ) : (
              <div className="relative z-10">
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Top row: Date, Time, Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                    <div>
                      <label style={labelStyle}>
                        <span className="flex items-center gap-2">
                          <Calendar size={14} style={{ color: "var(--cb-sand)" }} />
                          Date
                        </span>
                      </label>
                      <div className="relative">
                        <input
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          style={{ ...inputStyle, paddingRight: "10px" }}
                          onFocus={focusInput}
                          onBlur={blurInput}
                        />
                      </div>
                    </div>
                    <div>
                      <label style={labelStyle}>
                        <span className="flex items-center gap-2">
                          <Clock size={14} style={{ color: "var(--cb-sand)" }} />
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
                        <option value="" style={{ background: "var(--cb-sea-mid)", color: "var(--cb-ivory-subtle)" }}>Select</option>
                        {TIME_SLOTS.map((t) => (
                          <option key={t} value={t} style={{ background: "var(--cb-sea-mid)" }}>{t}</option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label style={labelStyle}>
                        <span className="flex items-center gap-2">
                          <Users size={14} style={{ color: "var(--cb-sand)" }} />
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
                        <option value="" style={{ background: "var(--cb-sea-mid)", color: "var(--cb-ivory-subtle)" }}>Select</option>
                        {[1,2,3,4,5,6,7,8,9,10,11,12].map(n => (
                          <option key={n} value={n} style={{ background: "var(--cb-sea-mid)" }}>
                            {n} {n === 1 ? "Guest" : "Guests"}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Middle row: Name & Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label style={labelStyle}>Full Name</label>
                      <input
                        type="text"
                        required
                        placeholder="Your full name"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        style={{ ...inputStyle }}
                        onFocus={focusInput}
                        onBlur={blurInput}
                      />
                    </div>
                    <div>
                      <label style={labelStyle}>Phone Number</label>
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
                  </div>

                  {/* Email */}
                  <div>
                    <label style={labelStyle}>Email Address</label>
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

                  {/* Special Requests */}
                  <div>
                    <label style={labelStyle}>Special Requests (Optional)</label>
                    <textarea
                      rows={3}
                      placeholder="Dietary requirements, anniversaries, preferred seating..."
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

                  <div className="pt-2">
                    <button
                      type="submit"
                      className="w-full relative overflow-hidden group rounded-xl transition-all duration-300"
                      style={{
                        background: "var(--cb-terracotta)",
                        color: "#fff",
                        padding: "18px",
                        fontSize: "0.95rem",
                        fontWeight: 600,
                        border: "none",
                        cursor: "pointer",
                        boxShadow: "0 8px 25px -8px rgba(234, 88, 12, 0.6)",
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.transform = "translateY(-2px)";
                        e.currentTarget.style.boxShadow = "0 12px 30px -8px rgba(234, 88, 12, 0.8)";
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.transform = "translateY(0)";
                        e.currentTarget.style.boxShadow = "0 8px 25px -8px rgba(234, 88, 12, 0.6)";
                      }}
                    >
                      <span className="relative z-10 flex items-center justify-center gap-2">
                        Complete Reservation
                      </span>
                    </button>
                    <p style={{ textAlign: "center", fontSize: "0.7rem", color: "var(--cb-ivory-subtle)", marginTop: "1rem" }}>
                      We will hold your table for 20 minutes past your reserved time.
                    </p>
                  </div>
                </form>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
