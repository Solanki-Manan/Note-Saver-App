import { Calendar, Copy, Eye, PencilLine, Trash2, Search, FileText } from "lucide-react";
import toast from "react-hot-toast";
import { useSelector, useDispatch } from "react-redux";
import { useState } from "react";
import { removeFromPastes } from "../redux/pasteSlice";
import { FormatDate } from "../utlis/formatDate";

const Paste = () => {
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();
  const [searchTerm, setSearchTerm] = useState("");

  const handleDelete = (id) => {
    dispatch(removeFromPastes(id));
  };

  const filteredPastes = pastes.filter((paste) =>
    paste.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}
      className="fade-in"
    >
      {/* Header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <span className="tag-pill">library</span>
          <span style={{ fontSize: 12, color: "#334155" }}>
            {pastes.length} {pastes.length === 1 ? "paste" : "pastes"} saved
          </span>
        </div>
        <h1
          style={{
            fontFamily: "'Syne', sans-serif",
            fontSize: "clamp(26px, 4vw, 36px)",
            fontWeight: 800,
            color: "#e2e8f0",
            letterSpacing: "-0.03em",
            lineHeight: 1.1,
          }}
        >
          Your <span className="shimmer-text">pastes</span>
        </h1>
        <p style={{ color: "#475569", fontSize: 13, marginTop: 6 }}>
          Browse, search, and manage all your saved snippets.
        </p>
      </div>

      {/* Search bar */}
      <div className="search-input-wrap fade-in-1" style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 16px", marginBottom: 24 }}>
        <Search size={16} color="#475569" style={{ flexShrink: 0 }} />
        <input
          type="search"
          placeholder="Search by title..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ width: "100%", fontSize: 14, background: "transparent", border: "none", color: "#e2e8f0" }}
        />
        {searchTerm && (
          <span style={{ fontSize: 11, color: "#475569", flexShrink: 0 }}>
            {filteredPastes.length} result{filteredPastes.length !== 1 ? "s" : ""}
          </span>
        )}
      </div>

      {/* Paste list */}
      <div className="fade-in-2" style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {filteredPastes.length > 0 ? (
          filteredPastes.map((paste, i) => (
            <div
              key={paste?._id}
              className="paste-item"
              style={{
                padding: "20px 24px",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
                gap: 16,
                animationDelay: `${i * 0.05}s`,
                flexWrap: "wrap",
              }}
            >
              {/* Left: title + preview */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 8 }}>
                  <FileText size={14} color="#6366f1" style={{ flexShrink: 0 }} />
                  <p
                    style={{
                      fontFamily: "'Syne', sans-serif",
                      fontSize: 17,
                      fontWeight: 700,
                      color: "#e2e8f0",
                      letterSpacing: "-0.02em",
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {paste?.title || "Untitled"}
                  </p>
                </div>
                <p
                  style={{
                    fontSize: 12,
                    color: "#475569",
                    lineHeight: 1.6,
                    display: "-webkit-box",
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: "vertical",
                    overflow: "hidden",
                    maxWidth: 520,
                  }}
                >
                  {paste?.content || "No content"}
                </p>
                <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 12 }}>
                  <Calendar size={12} color="#334155" />
                  <span style={{ fontSize: 11, color: "#334155" }}>{FormatDate(paste?.createdAt)}</span>
                  <span style={{ color: "#1e293b", fontSize: 11 }}>·</span>
                  <span style={{ fontSize: 11, color: "#334155" }}>
                    {paste?.content?.length || 0} chars
                  </span>
                </div>
              </div>

              {/* Right: action buttons */}
              <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
                <a href={`/?pasteId=${paste?._id}`}>
                  <button className="icon-btn edit" title="Edit">
                    <PencilLine size={15} />
                  </button>
                </a>
                <button
                  className="icon-btn delete"
                  title="Delete"
                  onClick={() => handleDelete(paste?._id)}
                >
                  <Trash2 size={15} />
                </button>
                <a href={`/pastes/${paste?._id}`} target="_blank">
                  <button className="icon-btn view" title="View">
                    <Eye size={15} />
                  </button>
                </a>
                <button
                  className="icon-btn copy"
                  title="Copy content"
                  onClick={() => {
                    navigator.clipboard.writeText(paste?.content);
                    toast.success("Copied to clipboard");
                  }}
                >
                  <Copy size={15} />
                </button>
              </div>
            </div>
          ))
        ) : (
          <div className="empty-state">
            <div
              style={{
                width: 56,
                height: 56,
                borderRadius: 14,
                background: "rgba(99,102,241,0.08)",
                border: "1px solid rgba(99,102,241,0.15)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <FileText size={24} color="#334155" />
            </div>
            <p style={{ fontSize: 15, fontWeight: 600, color: "#334155" }}>
              {searchTerm ? "No pastes found" : "No pastes yet"}
            </p>
            <p style={{ fontSize: 13, color: "#1e293b", textAlign: "center" }}>
              {searchTerm
                ? `No results for "${searchTerm}"`
                : "Create your first paste from the Home page."}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Paste;
