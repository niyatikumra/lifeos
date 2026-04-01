export default function Hero() {
  return (
    <section
  style={{
    background: "linear-gradient(180deg, #6B5FB5 0%, #7A6CC9 100%)",
    padding: "140px 40px",
  }}
>

      {/* INNER CONTENT (centered) */}
      <div
        style={{
          maxWidth: "1200px",
          margin: "0 auto",
          color: "white",
        }}
      >
        <h1
          style={{
            fontSize: "52px",
            lineHeight: "1.2",
            fontWeight: "600",
            marginBottom: "24px",
          }}
        >
          Balance your work, physical health,
          <br /> and emotional well-being —
          <br /> in one place.
        </h1>

        <p
          style={{
            fontSize: "18px",
            maxWidth: "650px",
            color: "hsla(0, 0%, 100%, 0.98)",
          }}
        >
          LifeOS helps you organize your life without pressure or overwhelm.
          Everything you need, calmly designed.
        </p>
      </div>
      <div
  style={{
    position: "relative",
    bottom: 0,
    left: 0,
    width: "100%",
    overflow: "hidden",
    lineHeight: 0,
  }}
>
  <svg
    viewBox="0 0 1440 100"
    xmlns="http://www.w3.org/2000/svg"
    style={{ display: "block" }}
  >
    <path
      fill="#ffffff"
      d="M0,40 C240,80 480,0 720,20 960,40 1200,80 1440,60 L1440,100 L0,100 Z"
    />
  </svg>
</div>

    </section>
  );
}
