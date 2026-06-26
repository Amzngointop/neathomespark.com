const content =
  "100% VERIFIED ★ TESTED BY PROFESSIONALS ★ AMAZON TOP PICKS ★ EXPERT REVIEWED ★ REAL BUYER RATINGS ★ EDITOR APPROVED ★ BEST SELLERS ONLY ★ HANDS-ON TESTED ★ UPDATED 2026 ★ NO SPONSORED PICKS ★     ";

export default function Marquee() {
  return (
    <div
      style={{
        width: "100%",
        overflow: "hidden",
        background: "#c8e06a",
        height: 44,
        display: "flex",
        alignItems: "center",
      }}
    >
      <div className="marquee-track">
        <span
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 13,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "#2d5a1b",
            whiteSpace: "nowrap",
          }}
        >
          {content}
        </span>
        <span
          style={{
            fontFamily: "var(--font-inter)",
            fontSize: 13,
            fontWeight: 600,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            color: "#2d5a1b",
            whiteSpace: "nowrap",
          }}
        >
          {content}
        </span>
      </div>
    </div>
  );
}
