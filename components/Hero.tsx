export default function Hero() {
  return (
    <section style={{ display: "flex", minHeight: 520, background: "#f5f5f0" }}>
      <div
        className="hero-text-col"
        style={{
          flex: "0 0 55%",
          padding: "80px 48px 80px 80px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          textAlign: "left",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 11,
            fontWeight: 600,
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "#3a7d44",
            marginBottom: 18,
          }}
        >
          Home Cleaning & Organization
        </p>

        <h1
          style={{
            fontFamily: "var(--font-lora), Georgia, serif",
            fontStyle: "italic",
            fontSize: "clamp(34px, 5vw, 56px)",
            fontWeight: 700,
            color: "#1a1a1a",
            lineHeight: 1.15,
            marginBottom: 18,
          }}
        >
          The Cleanest Home Starts With the Right Tools
        </h1>

        <p
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 17,
            color: "#555555",
            lineHeight: 1.7,
            maxWidth: 480,
          }}
        >
          We review vacuums, mops, microfiber cloths, scrub brushes, and storage organizers — so every pick on
          this site is backed by real Amazon sales data and verified buyer reviews.
        </p>
      </div>

      <div className="hero-image-col" style={{ flex: "0 0 45%", position: "relative", overflow: "hidden" }}>
        <img
          src="https://images.unsplash.com/photo-1591924450983-b8f7587ea332?q=80&w=1170&auto=format&fit=crop"
          alt="Clean home"
          style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
        />
      </div>
    </section>
  );
}
