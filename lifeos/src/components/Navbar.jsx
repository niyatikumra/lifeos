import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  const buttonStyle = {
    background: "#6B5FB5",
    color: "white",
    border: "none",
    borderRadius: "20px",
    padding: "8px 16px",
    cursor: "pointer",
    transition: "all 0.25s ease",
  };

  const handleMouseEnter = (e) => {
    e.target.style.background = "#5a4fcf";
    e.target.style.transform = "translateY(-2px)";
    e.target.style.boxShadow = "0 6px 18px rgba(107,95,181,0.3)";
  };

  const handleMouseLeave = (e) => {
    e.target.style.background = "#6B5FB5";
    e.target.style.transform = "translateY(0)";
    e.target.style.boxShadow = "none";
  };

  return (
    <div
      style={{
        padding: "20px 40px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        borderBottom: "1px solid #eee",
      }}
    >
      <div style={{ fontSize: "22px", fontWeight: "600", color: "#6B5FB5" }}>
        LifeOS
      </div>

      {/* RIGHT BUTTONS */}
      <div style={{ display: "flex", gap: "12px" }}>
        <button
          onClick={() => navigate("/login")}
          style={buttonStyle}
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
        >
          Try LifeOS
        </button>

        
      </div>
    </div>
  );
}
