import { Copy, ArrowLeft, Calendar, Clock } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector } from "react-redux";
import { useParams, Link } from "react-router-dom";
import { FormatDate } from "../utlis/formatDate";

const ViewPaste = () => {
  const { id } = useParams();
  const pastes = useSelector((state) => state.paste.pastes);
  const paste = pastes.filter((paste) => paste._id === id)[0];

  if (!paste) {
    return (
      <div
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "80px 24px",
          textAlign: "center",
        }}
      >
        <p style={{ color: "#475569", fontSize: 16 }}>Paste not found.</p>
        <Link to="/pastes" style={{ color: "#818cf8", fontSize: 14, marginTop: 12, display: "inline-block" }}>
          ← Back to pastes
        </Link>
      </div>
    );
  }

  const lineCount = paste.content ? paste.content.split("\n").length : 0;

  return (
    <div
      style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}
      className="fade-in"
    >
      {/* Back link */}
      <Link
        to="/pastes"
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: 6,
          fontSize: 13,
          color: "#475569",
          textDecoration: "none",
          marginBottom: 28,
          transition: "color 0.18s",
        }}
        onMouseEnter={(e) => (e.currentTarget.style.color = "#818cf8")}
        onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
      >
        <ArrowLeft size={14} /> Back to pastes
      </Link>

      {/* Header */}
      <div style={{ marginBottom: 28 }} className="fade-in-1">
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
          <span className="view-only-badge">
            <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#fb923c", display: "inline-block" }} />
            View Only
          </span>
        </div>
        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(22px, 3.5vw, 32px)",
            fontWeight: 800,
            color: "#e2e8f0",
            letterSpacing: "-0.03em",
            lineHeight: 1.15,
            marginBottom: 12,
          }}
        >
          {paste.title || "Untitled Paste"}
        </h1>

        {/* Meta */}
        <div style={{ display: "flex", gap: 20, flexWrap: "wrap" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Calendar size={13} color="#334155" />
            <span style={{ fontSize: 12, color: "#475569" }}>{FormatDate(paste.createdAt)}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
            <Clock size={13} color="#334155" />
            <span style={{ fontSize: 12, color: "#475569" }}>
              {lineCount} lines · {paste.content?.length || 0} chars
            </span>
          </div>
        </div>
      </div>

      {/* Code block */}
      <div className="code-editor fade-in-2">
        <div className="code-editor-header">
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div className="mac-dot-red" />
            <div className="mac-dot-yellow" />
            <div className="mac-dot-green" />
            <span
              style={{
                marginLeft: 10,
                fontSize: 11,
                color: "#334155",
                fontWeight: 500,
                letterSpacing: "0.04em",
                textTransform: "uppercase",
              }}
            >
              {paste.title || "untitled.txt"}
            </span>
          </div>
          <button
            className="icon-btn copy"
            onClick={() => {
              navigator.clipboard.writeText(paste.content);
              toast.success("Copied to clipboard");
            }}
            title="Copy content"
          >
            <Copy size={15} />
          </button>
        </div>

        <textarea
          value={paste.content}
          disabled
          className="code-editor-textarea"
          rows={24}
          style={{ opacity: 0.85 }}
        />

        <div
          style={{
            background: "rgba(13,19,32,0.9)",
            borderTop: "1px solid rgba(99,102,241,0.08)",
            padding: "7px 20px",
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <span style={{ fontSize: 11, color: "#1e3a5f" }}>read only</span>
          <div style={{ display: "flex", gap: 16 }}>
            <span style={{ fontSize: 11, color: "#334155" }}>Plain Text</span>
            <span style={{ fontSize: 11, color: "#334155" }}>UTF-8</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewPaste;
