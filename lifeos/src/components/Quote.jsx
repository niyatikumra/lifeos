export default function Quote() {
  return (
    <section
      style={{
        padding: "140px 40px",
        textAlign: "center",
        background:
          "linear-gradient(180deg, #ffffff 0%, #fafafa 100%)",
      }}
    >
      {/* Decorative line */}
      <div
        style={{
          width: "60px",
          height: "3px",
          background: "#ddd",
          margin: "0 auto 40px",
          borderRadius: "2px",
        }}
      />

      <h2
        style={{
          fontSize: "38px",
          fontWeight: 600,
          lineHeight: 1.5,
          maxWidth: "900px",
          margin: "0 auto 28px",
          color: "#111",
          fontStyle: "italic",
        }}
      >
        “When we balance our work, physical health, and emotional well-being,
        life begins to feel sorted.”
      </h2>

      <p
        style={{
          fontSize: "16px",
          color: "#777",
          letterSpacing: "0.3px",
        }}
      >
        LifeOS helps you bring that balance into one simple system.
      </p>
    </section>
  );
}
