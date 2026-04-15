import { useState } from "react";
import { Star, ExternalLink, MapPin, ChevronLeft, ChevronRight } from "lucide-react";

/* ================================================================
   GOOGLE MAPS REVIEWS — Mock data ready for real integration
   
   HOW TO ADD REAL REVIEWS:
   1. Go to Costa Blanca's Google Maps listing
   2. Copy each reviewer's name, rating, text, date, avatar initial
   3. Add the Google Maps link to the reviewer's googleMapsUrl field
   4. Optionally set avatarUrl to their Google profile photo URL
   ================================================================ */

interface GoogleReview {
  id: string;
  name: string;
  rating: number;
  text: string;
  date: string;
  avatarInitial: string;
  avatarColor: string;
  /** 
   * Replace null with the actual Google Maps reviewer URL 
   * e.g. "https://maps.google.com/maps/contrib/1234567890"
   */
  googleMapsUrl: string | null;
  /** Optional: reviewer's photo URL from Google */
  avatarUrl?: string;
  location?: string;
}

const googleReviews: GoogleReview[] = [
  {
    id: "r1",
    name: "Ahmed Khalil",
    rating: 5,
    text: "واحدة من أحسن التجارب اللي مريت بيها في القاهرة. الأكل طازج بشكل لا يصدق، والخدمة استثنائية. جربت السيباص المشوي وكان خيال — يتذوب في الفم. سأعود بالتأكيد.",
    date: "March 2025",
    avatarInitial: "A",
    avatarColor: "#2563EB",
    googleMapsUrl: null, // Replace with real Google Maps reviewer link
    location: "Cairo",
  },
  {
    id: "r2",
    name: "Nour El-Din",
    rating: 5,
    text: "Celebrated our anniversary at Costa Blanca and it exceeded every expectation. The ambiance is absolutely stunning — feels like you're dining on the Mediterranean coast. The beef filet was cooked to absolute perfection.",
    date: "February 2025",
    avatarInitial: "N",
    avatarColor: "#16A34A",
    googleMapsUrl: null,
    location: "New Cairo",
  },
  {
    id: "r3",
    name: "Sara Mostafa",
    rating: 5,
    text: "The grilled shrimps are honestly life-changing. Beautiful presentation, portions are generous, and the staff remembered my name on my second visit. This is what hospitality should feel like.",
    date: "January 2025",
    avatarInitial: "S",
    avatarColor: "#9333EA",
    googleMapsUrl: null,
    location: "Zamalek",
  },
  {
    id: "r4",
    name: "Karim Hassan",
    rating: 5,
    text: "The limonata alone is worth the visit. But the food? Next level. The polo insalata is fresh, flavourful, and so well balanced. Costa Blanca has become our family's go-to for special occasions.",
    date: "December 2024",
    avatarInitial: "K",
    avatarColor: "#EA580C",
    googleMapsUrl: null,
    location: "Sheikh Zayed",
  },
  {
    id: "r5",
    name: "Laila Ibrahim",
    rating: 5,
    text: "Incredible service from start to finish. The French Toast dessert was heavenly, and the rip-eye steak cooked perfectly to medium-rare. The atmosphere is warm yet sophisticated — a rare combination in Cairo.",
    date: "November 2024",
    avatarInitial: "L",
    avatarColor: "#0891B2",
    googleMapsUrl: null,
    location: "Maadi",
  },
];

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          size={14}
          fill={i < rating ? "var(--cb-sand)" : "none"}
          style={{
            color: i < rating ? "var(--cb-sand)" : "var(--cb-ivory-subtle)",
          }}
        />
      ))}
    </div>
  );
}

function ReviewCard({ review }: { review: GoogleReview }) {
  const [expanded, setExpanded] = useState(false);
  const isLong = review.text.length > 200;
  const displayText = isLong && !expanded ? review.text.slice(0, 200) + "…" : review.text;

  return (
    <div
      className="flex flex-col h-full rounded-2xl p-6 transition-all duration-200"
      style={{
        background: "var(--cb-sea-light)",
        border: "1px solid var(--cb-border-subtle)",
        boxShadow: "var(--shadow-card)",
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--cb-border)";
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.borderColor = "var(--cb-border-subtle)";
      }}
    >
      {/* Google Maps logo + rating */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          {/* Google G icon */}
          <div
            className="w-7 h-7 rounded flex items-center justify-center flex-shrink-0"
            style={{ background: "#fff" }}
          >
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
          </div>
          <StarRating rating={review.rating} />
        </div>
        <span
          style={{
            fontSize: "var(--text-xs)",
            color: "var(--cb-ivory-subtle)",
          }}
        >
          {review.date}
        </span>
      </div>

      {/* Review text */}
      <p
        style={{
          fontSize: "var(--text-sm)",
          color: "var(--cb-ivory-dim)",
          lineHeight: 1.75,
          flex: 1,
          marginBottom: "0.5rem",
        }}
      >
        "{displayText}"
      </p>
      {isLong && (
        <button
          onClick={() => setExpanded(!expanded)}
          style={{
            fontSize: "var(--text-xs)",
            color: "var(--cb-sand)",
            background: "none",
            border: "none",
            cursor: "pointer",
            padding: 0,
            marginBottom: "1rem",
            textAlign: "left",
          }}
        >
          {expanded ? "Show less" : "Read more"}
        </button>
      )}

      {/* Reviewer info */}
      <div className="flex items-center justify-between mt-auto pt-4" style={{ borderTop: "1px solid var(--cb-border-subtle)" }}>
        <div className="flex items-center gap-3">
          {review.avatarUrl ? (
            <img
              src={review.avatarUrl}
              alt={review.name}
              className="w-9 h-9 rounded-full object-cover"
            />
          ) : (
            <div
              className="w-9 h-9 rounded-full flex items-center justify-center text-white font-semibold flex-shrink-0"
              style={{ background: review.avatarColor, fontSize: "0.9rem" }}
            >
              {review.avatarInitial}
            </div>
          )}
          <div>
            <p
              style={{
                fontFamily: "var(--font-body)",
                fontSize: "var(--text-sm)",
                fontWeight: 600,
                color: "var(--cb-ivory)",
              }}
            >
              {review.name}
            </p>
            {review.location && (
              <div className="flex items-center gap-1 mt-0.5">
                <MapPin size={10} style={{ color: "var(--cb-ivory-subtle)" }} />
                <span style={{ fontSize: "0.7rem", color: "var(--cb-ivory-subtle)" }}>
                  {review.location}
                </span>
              </div>
            )}
          </div>
        </div>

        {/* Link to Google Maps review (ready to populate) */}
        {review.googleMapsUrl ? (
          <a
            href={review.googleMapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 transition-colors duration-200"
            style={{ fontSize: "0.7rem", color: "var(--cb-ivory-subtle)" }}
            onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
            onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-ivory-subtle)")}
          >
            View on Google
            <ExternalLink size={10} />
          </a>
        ) : (
          <span
            style={{
              fontSize: "0.65rem",
              color: "var(--cb-ivory-subtle)",
              background: "rgba(247,243,238,0.04)",
              padding: "3px 8px",
              borderRadius: "99px",
              border: "1px solid var(--cb-border-subtle)",
            }}
          >
            Google Review
          </span>
        )}
      </div>
    </div>
  );
}

export function Testimonials() {
  const [startIdx, setStartIdx] = useState(0);
  const visibleCount = 3; // Show 3 at a time on desktop

  const prev = () =>
    setStartIdx((i) => Math.max(0, i - 1));
  const next = () =>
    setStartIdx((i) => Math.min(googleReviews.length - 1, i + 1));

  // Calculate overall rating
  const avgRating = (
    googleReviews.reduce((sum, r) => sum + r.rating, 0) / googleReviews.length
  ).toFixed(1);

  return (
    <section
      id="testimonials"
      className="cb-section"
      style={{ background: "var(--cb-deep-sea)" }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <span className="cb-label">Customer Reviews</span>
          </div>
          <h2 className="cb-section-title mb-4">
            What Our Guests <em>Say</em>
          </h2>

          {/* Aggregate rating */}
          <div
            className="inline-flex items-center gap-4 px-6 py-3 rounded-2xl mx-auto mt-2"
            style={{
              background: "var(--cb-sea-light)",
              border: "1px solid var(--cb-border-subtle)",
            }}
          >
            <div>
              <p style={{ fontFamily: "var(--font-heading)", fontSize: "2.2rem", fontWeight: 700, color: "var(--cb-sand)", lineHeight: 1 }}>
                {avgRating}
              </p>
              <p style={{ fontSize: "0.65rem", color: "var(--cb-ivory-subtle)", textTransform: "uppercase", letterSpacing: "0.12em" }}>
                Overall
              </p>
            </div>
            <div style={{ width: "1px", height: "40px", background: "var(--cb-border-subtle)" }} />
            <div>
              <div className="flex items-center gap-1 mb-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={15} fill="var(--cb-sand)" style={{ color: "var(--cb-sand)" }} />
                ))}
              </div>
              <p style={{ fontSize: "0.7rem", color: "var(--cb-ivory-subtle)" }}>
                Based on {googleReviews.length} Google reviews
              </p>
            </div>
            <div style={{ width: "1px", height: "40px", background: "var(--cb-border-subtle)" }} />
            <div className="flex items-center gap-2">
              <svg viewBox="0 0 24 24" width="20" height="20">
                <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
                <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
                <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
                <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
              </svg>
              <span style={{ fontSize: "0.75rem", color: "var(--cb-ivory-dim)", fontWeight: 500 }}>Google Maps</span>
            </div>
          </div>
        </div>

        {/* Desktop: 3-column grid */}
        <div className="hidden lg:grid grid-cols-3 gap-6 mb-8">
          {googleReviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        {/* Mobile: carousel */}
        <div className="lg:hidden">
          <div className="overflow-hidden">
            <ReviewCard review={googleReviews[startIdx]} />
          </div>
          <div className="flex items-center justify-center gap-4 mt-6">
            <button
              onClick={prev}
              disabled={startIdx === 0}
              className="p-3 rounded-full transition-colors duration-200"
              style={{
                background: startIdx === 0 ? "rgba(247,243,238,0.04)" : "rgba(247,243,238,0.08)",
                border: "1px solid var(--cb-border-subtle)",
                color: startIdx === 0 ? "var(--cb-ivory-subtle)" : "var(--cb-ivory)",
                cursor: startIdx === 0 ? "not-allowed" : "pointer",
              }}
              aria-label="Previous review"
            >
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {googleReviews.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setStartIdx(i)}
                  className="rounded-full transition-all duration-200"
                  style={{
                    width: i === startIdx ? "24px" : "8px",
                    height: "8px",
                    background: i === startIdx ? "var(--cb-sand)" : "rgba(247,243,238,0.2)",
                    border: "none",
                    cursor: "pointer",
                  }}
                  aria-label={`Go to review ${i + 1}`}
                />
              ))}
            </div>
            <button
              onClick={next}
              disabled={startIdx === googleReviews.length - 1}
              className="p-3 rounded-full transition-colors duration-200"
              style={{
                background: startIdx === googleReviews.length - 1 ? "rgba(247,243,238,0.04)" : "rgba(247,243,238,0.08)",
                border: "1px solid var(--cb-border-subtle)",
                color: startIdx === googleReviews.length - 1 ? "var(--cb-ivory-subtle)" : "var(--cb-ivory)",
                cursor: startIdx === googleReviews.length - 1 ? "not-allowed" : "pointer",
              }}
              aria-label="Next review"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Link to Google Maps page */}
        <div className="text-center mt-8">
          <a
            href="https://maps.google.com" // TODO: Replace with real Costa Blanca Google Maps listing URL
            target="_blank"
            rel="noopener noreferrer"
            className="cb-btn-secondary"
            id="google-maps-all-reviews-btn"
          >
            <svg viewBox="0 0 24 24" width="16" height="16">
              <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/>
              <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/>
              <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/>
              <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/>
            </svg>
            See All Reviews on Google Maps
            <ExternalLink size={14} />
          </a>
        </div>
      </div>
    </section>
  );
}
