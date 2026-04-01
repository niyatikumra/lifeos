export default function Access() {
  return (
    <section
      style={{
        padding: "100px 40px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: "60px",
        alignItems: "center",
      }}
    >
      {/* LEFT: Image placeholder */}
      <div
  style={{
    height: "300px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "white",
    boxShadow: "0 20px 40px rgba(0,0,0,0.05)",
    overflow: "hidden",
  }}
>
  <img
    src="/screens/landingimage.png"   // 👈 public/screen/phone.png
    alt="LifeOS screen"
    style={{
      width: "100%",
      height: "100%",
      objectFit: "cover",
    }}
  />
</div>


      {/* RIGHT: Text */}
      <div>
        <h2 style={{ fontSize: "32px", marginBottom: "16px" }}>
          Access for all, not just the privileged
        </h2>
        <p style={{ fontSize: "18px", color: "#555", lineHeight: "1.6" }}>
          LifeOS is built to be simple, inclusive, and accessible — so that
          organizing your life and well-being isn’t limited to a few, but
          available to everyone.
        </p>
      </div>
    </section>
  );
}
