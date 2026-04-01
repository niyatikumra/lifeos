import { useState } from "react";

export default function LifeOSStory() {
  return (
    <>
      {/* 🔹 CENTER HEADING (NEW) */}
      <h2
        style={{
          textAlign: "center",
          fontSize: "42px",
          fontWeight: 700,
          marginBottom: "60px",
        }}
      >
        What can we do with LifeOS?
      </h2>

      <section
        style={{
          padding: "0 40px 120px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "32px", // 👈 PHONE & LIST CLOSE
          alignItems: "center",
        }}
      >
        {/* LEFT: Phone placeholder */}
        <div
          style={{
            width: "300px",
            height: "600px",
            borderRadius: "36px",
            background: "#111",
            padding: "12px",
            boxShadow: "0 30px 60px rgba(0,0,0,0.2)",
            justifySelf: "center",
          }}
        >
          <div
            style={{
              width: "100%",
              height: "100%",
              borderRadius: "28px",
              background: "var(--lavender-light)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#999",
              fontSize: "16px",
            }}
          >
            App screen
          </div>
        </div>

        {/* RIGHT: Feature accordions */}
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <FeatureBlock
            title="Organize your daily work"
            description="Plan tasks, set priorities, and manage your day with clarity instead of chaos."
          />
          <FeatureBlock
            title="Build habits that support you"
            description="Create routines that grow with you. No guilt, just gentle consistency."
          />
          <FeatureBlock
            title="Understand your emotions"
            description="Reflect, journal, and notice emotional patterns over time in a calm space."
          />
          <FeatureBlock
            title="Track expenses mindfully"
            description="Stay aware of your spending habits without stress or overwhelm."
          />
        </div>
      </section>
    </>
  );
}

/* Accordion block */
function FeatureBlock({ title, description }) {
  const [open, setOpen] = useState(false);
  const [hover, setHover] = useState(false);

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        background: hover ? "#f7f7f7" : "#fff",
        borderRadius: "18px",
        border: hover
          ? "1px solid #dcdcdc"
          : "1px solid rgba(0,0,0,0.08)",
        boxShadow: open
          ? "0 18px 45px rgba(0,0,0,0.12)"
          : "0 10px 30px rgba(0,0,0,0.06)",
        transition: "all 0.25s ease",
        overflow: "hidden",
      }}
    >
      <button
        onClick={() => setOpen(!open)}
        style={{
          all: "unset",
          cursor: "pointer",
          width: "100%",
          padding: "26px 28px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span style={{ fontSize: "20px", fontWeight: 500 }}>
          {title}
        </span>

        {/* 🔽 DROPDOWN ARROW (EVERY BOX) */}
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRight: "2px solid #666",
            borderBottom: "2px solid #666",
            transform: open ? "rotate(-135deg)" : "rotate(45deg)",
            transition: "transform 0.25s ease",
          }}
        />
      </button>

      <div
        style={{
          maxHeight: open ? "120px" : "0px",
          opacity: open ? 1 : 0,
          transition: "all 0.25s ease",
        }}
      >
        <div
          style={{
            padding: "0 28px 24px",
            color: "#555",
            fontSize: "15px",
            lineHeight: 1.6,
          }}
        >
          {description}
        </div>
      </div>
    </div>
  );
}
