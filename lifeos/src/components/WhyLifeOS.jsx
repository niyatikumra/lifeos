export default function WhyLifeOS() {
  return (
    <section
      style={{
        padding: "120px 40px",
        background: "linear-gradient(180deg, #ffffff 0%, #F6F4FF 100%)",
      }}
    >
      <h2
        style={{
          fontSize: "40px",
          marginBottom: "60px",
          textAlign: "center",
        }}
      >
        Why choose LifeOS?
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(3, 1fr)",
          gap: "28px",
          maxWidth: "1200px",
          margin: "0 auto",
        }}
      >
        <Card
          title="One place for everything"
          subtitle="Tasks, habits, emotions, and reflections — together."
        />
        <Card
          title="Built for balance"
          subtitle="Designed to support you, not overwhelm you."
        />
        <Card
          title="Accessible to all"
          subtitle="Thoughtfully crafted for everyone, not just a few."
        />
      </div>
    </section>
  );
}

function Card({ title, subtitle }) {
  return (
    <div
      style={{
        height: "200px",
        borderRadius: "20px",
        background: "white",
        padding: "32px",
        boxShadow: "0 20px 40px rgba(107,95,181,0.08)",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        transition: "transform 0.3s ease, box-shadow 0.3s ease",
        position: "relative",
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = "translateY(-6px)";
        e.currentTarget.style.boxShadow =
          "0 30px 60px rgba(107,95,181,0.15)";
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = "translateY(0)";
        e.currentTarget.style.boxShadow =
          "0 20px 40px rgba(107,95,181,0.08)";
      }}
    >
      {/* Accent line */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          height: "4px",
          width: "100%",
          borderRadius: "20px 20px 0 0",
          background: "linear-gradient(90deg, #6B5FB5, #9A90E8)",
        }}
      />

      <h3
        style={{
          fontSize: "20px",
          marginBottom: "12px",
        }}
      >
        {title}
      </h3>

      <p
        style={{
          fontSize: "15px",
          color: "#555",
          lineHeight: "1.6",
        }}
      >
        {subtitle}
      </p>
    </div>
  );
}
