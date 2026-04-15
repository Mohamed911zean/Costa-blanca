import { MapPin, Phone, Mail, Clock, ExternalLink } from "lucide-react";

interface Location {
  id: string;
  name: string;
  address: string;
  phone: string;
  email: string;
  hours: string;
  /**
   * Replace with the real Google Maps embed URL for each branch.
   * Get it from: Google Maps → Share → Embed a map → Copy HTML → extract src URL
   */
  mapEmbedUrl: string;
  /**
   * Replace with the full Google Maps link (for "Open in Maps" button).
   */
  googleMapsLink: string;
}

const locations: Location[] = [
  {
    id: "1",
    name: "Sheikh Zayed",
    address: "Sheikh Zayed City, Giza Governorate, Egypt",
    phone: "+20 2 3854 7100",
    email: "info@costablanca.eg",
    hours: "Daily: 11:00 AM – 12:00 AM",
    mapEmbedUrl: "https://maps.google.com/maps?width=100%25&height=600&hl=en&q=30.0347618,31.0298176+(Costa%20Blanca)&t=&z=15&ie=UTF8&iwloc=B&output=embed",
    googleMapsLink: "https://www.google.com/maps/place/Costa+Blanca/@30.0347664,31.0323925,17z/data=!3m1!4b1!4m6!3m5!1s0x14585b08a90cc11f:0x9e330d0995d74c0d!8m2!3d30.0347618!4d31.0298176",
  }
];

export function LocationsSection() {
  return (
    <section
      id="locations"
      className="cb-section"
      style={{ background: "var(--cb-sea-mid)" }}
    >
      <div className="container mx-auto px-5 lg:px-10">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="flex justify-center mb-4">
            <span className="cb-label">Find Us</span>
          </div>
          <h2 className="cb-section-title mb-4">
            Our <em>Location</em>
          </h2>
          <p style={{ color: "var(--cb-ivory-dim)", maxWidth: "480px", margin: "0 auto" }}>
            Visit Costa Blanca in Sheikh Zayed and experience the Mediterranean's finest culinary traditions, right here in Egypt.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 max-w-4xl mx-auto">
          {locations.map((loc) => (
            <div
              key={loc.id}
              className="rounded-2xl overflow-hidden transition-all duration-200"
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
              {/* Map iframe */}
              <div style={{ height: "240px", position: "relative", overflow: "hidden" }}>
                <iframe
                  src={loc.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0, filter: "brightness(0.85) saturate(0.7)" }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title={`Map of Costa Blanca ${loc.name}`}
                />
                {/* Open in Maps button overlay */}
                <a
                  href={loc.googleMapsLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-4 right-4 flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-colors duration-200"
                  style={{
                    background: "rgba(13,27,42,0.90)",
                    color: "var(--cb-ivory)",
                    border: "1px solid var(--cb-border-subtle)",
                    backdropFilter: "blur(8px)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "var(--cb-terracotta)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLAnchorElement).style.background = "rgba(13,27,42,0.90)";
                  }}
                >
                  <ExternalLink size={12} />
                  Open in Google Maps
                </a>
              </div>

              {/* Branch Info */}
              <div className="p-6">
                <div className="flex items-center gap-2 mb-4">
                  <div
                    className="w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ background: "rgba(201,169,110,0.12)", border: "1px solid var(--cb-border)" }}
                  >
                    <MapPin size={14} style={{ color: "var(--cb-sand)" }} />
                  </div>
                  <h3
                    style={{
                      fontFamily: "var(--font-heading)",
                      fontSize: "1.4rem",
                      color: "var(--cb-ivory)",
                      lineHeight: 1,
                    }}
                  >
                    Costa Blanca {loc.name}
                  </h3>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <MapPin size={15} className="flex-shrink-0 mt-0.5" style={{ color: "var(--cb-sand)" }} />
                    <span style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)" }}>{loc.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone size={15} className="flex-shrink-0" style={{ color: "var(--cb-sand)" }} />
                    <a
                      href={`tel:${loc.phone}`}
                      style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)", transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-ivory-dim)")}
                    >
                      {loc.phone}
                    </a>
                  </div>
                  <div className="flex items-center gap-3">
                    <Mail size={15} className="flex-shrink-0" style={{ color: "var(--cb-sand)" }} />
                    <a
                      href={`mailto:${loc.email}`}
                      style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)", transition: "color 0.2s" }}
                      onMouseEnter={(e) => (e.currentTarget.style.color = "var(--cb-sand)")}
                      onMouseLeave={(e) => (e.currentTarget.style.color = "var(--cb-ivory-dim)")}
                    >
                      {loc.email}
                    </a>
                  </div>
                  <div
                    className="flex items-center gap-3 pt-3"
                    style={{ borderTop: "1px solid var(--cb-border-subtle)" }}
                  >
                    <Clock size={15} className="flex-shrink-0" style={{ color: "var(--cb-sand)" }} />
                    <span style={{ fontSize: "var(--text-sm)", color: "var(--cb-ivory-dim)" }}>{loc.hours}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
