import { NavLink } from "react-router-dom";
import { NavbarData } from "../data/Navbar";
import { ClipboardList } from "lucide-react";

const Navbar = () => {
  return (
    <nav
      style={{
        background: "rgba(8,12,20,0.92)",
        backdropFilter: "blur(20px)",
        borderBottom: "1px solid rgba(99,102,241,0.12)",
        position: "sticky",
        top: 0,
        zIndex: 50,
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "0 24px",
          height: 60,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Logo */}
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div
            style={{
              width: 32,
              height: 32,
              borderRadius: 8,
              background: "linear-gradient(135deg, #6366f1, #7c3aed)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              boxShadow: "0 0 14px rgba(99,102,241,0.4)",
            }}
          >
            <ClipboardList size={17} color="white" />
          </div>
          <span
            style={{
              fontFamily: "'Syne', sans-serif",
              fontWeight: 700,
              fontSize: 18,
              color: "#e2e8f0",
              letterSpacing: "-0.02em",
            }}
          >
            paste<span style={{ color: "#818cf8" }}>.dev</span>
          </span>
        </div>

        {/* Nav links */}
        <div style={{ display: "flex", gap: 6 }}>
          {NavbarData.map((link, idx) => (
            <NavLink
              key={idx}
              to={link.path}
              end={link.path === "/"}
              style={({ isActive }) => ({
                padding: "6px 16px",
                borderRadius: 8,
                fontSize: 13,
                fontWeight: 600,
                fontFamily: "'JetBrains Mono', monospace",
                textDecoration: "none",
                transition: "all 0.18s ease",
                background: isActive
                  ? "rgba(99,102,241,0.15)"
                  : "transparent",
                color: isActive ? "#818cf8" : "#64748b",
                border: isActive
                  ? "1px solid rgba(99,102,241,0.3)"
                  : "1px solid transparent",
              })}
            >
              {link.title}
            </NavLink>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
