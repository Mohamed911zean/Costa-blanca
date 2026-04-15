import { useState, useRef, useEffect } from "react";
import { MessageCircle, X, Send } from "lucide-react";

interface Message {
  id: string;
  text: string;
  isBot: boolean;
}

const faqResponses: Record<string, string> = {
  hours: "We're open daily from 11:00 AM to 12:00 AM at our Sheikh Zayed location.",
  prices: "Our menu ranges from 65 EGP for drinks to 385 EGP for premium grills. Most mains are between 145–285 EGP.",
  reservation: "You can make a reservation right here on this page! Scroll down to the 'Reserve Your Table' section.",
  location: "We are located in Sheikh Zayed, Giza. We look forward to offering you a warm dining experience.",
  menu: "We serve Mediterranean cuisine — fresh seafood, premium grills, pasta, salads, and handcrafted drinks. You can also download our full menu PDF from the menu section!",
  delivery: "Yes! Add items to your cart from the menu section and place your order directly.",
  parking: "Our location has convenient parking available for all guests.",
};

export function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      text: "Welcome to Costa Blanca! 🌊 Ask me about our menu, hours, reservations, or locations.",
      isBot: true,
    },
  ]);
  const [input, setInput] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      text: input,
      isBot: false,
    };

    setMessages((prev) => [...prev, userMessage]);

    const lower = input.toLowerCase();
    let response =
      "I'm not sure about that. You can ask about our hours, menu, prices, reservations, or locations — or call us directly!";

    if (lower.includes("hour") || lower.includes("open") || lower.includes("close") || lower.includes("time")) {
      response = faqResponses.hours;
    } else if (lower.includes("price") || lower.includes("cost") || lower.includes("egp") || lower.includes("how much")) {
      response = faqResponses.prices;
    } else if (lower.includes("reserv") || lower.includes("book") || lower.includes("table")) {
      response = faqResponses.reservation;
    } else if (lower.includes("location") || lower.includes("address") || lower.includes("where") || lower.includes("zayed") || lower.includes("october")) {
      response = faqResponses.location;
    } else if (lower.includes("menu") || lower.includes("food") || lower.includes("dish") || lower.includes("eat")) {
      response = faqResponses.menu;
    } else if (lower.includes("deliver") || lower.includes("order") || lower.includes("takeaway")) {
      response = faqResponses.delivery;
    } else if (lower.includes("park")) {
      response = faqResponses.parking;
    }

    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: (Date.now() + 1).toString(), text: response, isBot: true },
      ]);
    }, 400);

    setInput("");
  };

  const suggestions = ["Opening hours?", "Menu & prices", "Make a reservation", "Where are you located?"];

  return (
    <>
      {/* FAB Button */}
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="fixed bottom-6 right-6 w-14 h-14 rounded-full z-50 flex items-center justify-center transition-all duration-200"
          style={{
            background: "var(--cb-terracotta)",
            color: "#fff",
            boxShadow: "var(--shadow-terra-glow)",
            border: "none",
          }}
          onMouseEnter={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--cb-terracotta-hover)";
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1.08)";
          }}
          onMouseLeave={(e) => {
            (e.currentTarget as HTMLButtonElement).style.background = "var(--cb-terracotta)";
            (e.currentTarget as HTMLButtonElement).style.transform = "scale(1)";
          }}
          aria-label="Open chat"
        >
          <MessageCircle size={24} />
        </button>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div
          className="fixed bottom-0 sm:bottom-6 right-0 sm:right-6 left-0 sm:left-auto w-full sm:w-[380px] h-[85dvh] sm:h-[480px] rounded-t-2xl sm:rounded-2xl z-50 flex flex-col overflow-hidden animate-in slide-in-from-bottom-8 sm:slide-in-from-bottom-4 duration-300 shadow-2xl"
          style={{
            background: "var(--cb-sea-mid)",
            border: "1px solid var(--cb-border-subtle)",
            boxShadow: "0 -10px 50px rgba(0,0,0,0.6)",
          }}
        >
          {/* Header */}
          <div
            className="flex items-center justify-between p-4"
            style={{
              background: "var(--cb-sea-light)",
              borderBottom: "1px solid var(--cb-border-subtle)",
            }}
          >
            <div className="flex items-center gap-3">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center"
                style={{ background: "rgba(201,169,110,0.15)", border: "1px solid var(--cb-border)" }}
              >
                <span style={{ fontFamily: "var(--font-heading)", color: "var(--cb-sand)", fontSize: "14px", fontWeight: 600 }}>C</span>
              </div>
              <div>
                <p style={{ fontSize: "var(--text-sm)", fontWeight: 600, color: "var(--cb-ivory)", lineHeight: 1 }}>Costa Blanca</p>
                <p style={{ fontSize: "0.65rem", color: "var(--cb-ivory-subtle)", marginTop: "2px" }}>Usually replies instantly</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-lg transition-colors duration-200"
              style={{ color: "var(--cb-ivory-dim)", background: "none", border: "none" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-ivory)"; }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.color = "var(--cb-ivory-dim)"; }}
              aria-label="Close chat"
            >
              <X size={17} />
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${msg.isBot ? "justify-start" : "justify-end"}`}
              >
                <div
                  className="max-w-[85%] px-3.5 py-2.5 rounded-2xl"
                  style={
                    msg.isBot
                      ? {
                          background: "var(--cb-sea-light)",
                          border: "1px solid var(--cb-border-subtle)",
                          color: "var(--cb-ivory-dim)",
                          borderBottomLeftRadius: "6px",
                          fontSize: "var(--text-sm)",
                          lineHeight: 1.6,
                        }
                      : {
                          background: "var(--cb-terracotta)",
                          color: "#fff",
                          borderBottomRightRadius: "6px",
                          fontSize: "var(--text-sm)",
                          lineHeight: 1.6,
                        }
                  }
                >
                  {msg.text}
                </div>
              </div>
            ))}

            {/* Suggestions (only after first bot message) */}
            {messages.length === 1 && (
              <div className="flex flex-wrap gap-2 mt-2">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => { setInput(s); }}
                    className="px-3 py-1.5 rounded-full text-xs transition-colors duration-200"
                    style={{
                      background: "rgba(201,169,110,0.08)",
                      border: "1px solid var(--cb-border)",
                      color: "var(--cb-sand)",
                      cursor: "pointer",
                    }}
                    onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.16)"; }}
                    onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "rgba(201,169,110,0.08)"; }}
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div
            className="p-3"
            style={{ borderTop: "1px solid var(--cb-border-subtle)" }}
          >
            <div className="flex gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                placeholder="Ask a question…"
                className="flex-1 px-3 py-2.5 rounded-xl text-sm outline-none transition-all duration-200"
                style={{
                  background: "var(--cb-sea-light)",
                  border: "1px solid var(--cb-border-subtle)",
                  color: "var(--cb-ivory)",
                  fontFamily: "var(--font-body)",
                }}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = "var(--cb-sand)";
                  e.currentTarget.style.boxShadow = "0 0 0 2px rgba(201,169,110,0.12)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor = "var(--cb-border-subtle)";
                  e.currentTarget.style.boxShadow = "none";
                }}
              />
              <button
                onClick={handleSend}
                className="p-2.5 rounded-xl transition-colors duration-200"
                style={{
                  background: "var(--cb-terracotta)",
                  color: "#fff",
                  border: "none",
                }}
                onMouseEnter={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "var(--cb-terracotta-hover)"; }}
                onMouseLeave={(e) => { (e.currentTarget as HTMLButtonElement).style.background = "var(--cb-terracotta)"; }}
                aria-label="Send message"
              >
                <Send size={17} />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
