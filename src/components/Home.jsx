import { Copy, PlusCircle, Save, RotateCcw } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { addToPastes, updatePastes } from "../redux/pasteSlice";
import { useSearchParams } from "react-router-dom";

const Home = () => {
  const [value, setValue] = useState("");
  const [title, setTitle] = useState("");
  const [searchParams, setSearchParams] = useSearchParams();
  const pasteId = searchParams.get("pasteId");
  const pastes = useSelector((state) => state.paste.pastes);
  const dispatch = useDispatch();

  const createPaste = () => {
    const paste = {
      title: title,
      content: value,
      _id:
        pasteId ||
        Date.now().toString(36) + Math.random().toString(36).substring(2),
      createdAt: new Date().toISOString(),
    };
    if (pasteId) {
      dispatch(updatePastes(paste));
    } else {
      dispatch(addToPastes(paste));
    }
    setTitle("");
    setValue("");
    setSearchParams({});
  };

  const resetPaste = () => {
    setTitle("");
    setValue("");
    setSearchParams({});
  };

  useEffect(() => {
    if (pasteId) {
      const paste = pastes.find((p) => p._id === pasteId);
      if (paste) {
        setTitle(paste.title);
        setValue(paste.content);
      }
    }
  }, [pasteId, pastes]);

  const charCount = value.length;
  const lineCount = value ? value.split("\n").length : 0;

  return (
    <div
      style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 24px" }}
      className="fade-in"
    >
      {/* Page header */}
      <div style={{ marginBottom: 32 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 6 }}>
          <span className="tag-pill">{pasteId ? "editing" : "new paste"}</span>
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
          {pasteId ? (
            <>Edit <span className="shimmer-text">Paste</span></>
          ) : (
            <>Create a new <span className="shimmer-text">paste</span></>
          )}
        </h1>
        <p style={{ color: "#475569", fontSize: 13, marginTop: 6 }}>
          {pasteId
            ? "Modify your content and save changes."
            : "Write or paste your content below and give it a title."}
        </p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        {/* Title row */}
        <div className="fade-in-1" style={{ display: "flex", gap: 12, alignItems: "center" }}>
          <input
            type="text"
            placeholder="// paste title..."
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="title-input"
            style={{ flex: 1 }}
          />
          <div style={{ display: "flex", gap: 8, flexShrink: 0 }}>
            <button className="btn-primary" onClick={createPaste}>
              <Save size={15} />
              {pasteId ? "Update" : "Create"}
            </button>
            {pasteId && (
              <button className="btn-ghost" onClick={resetPaste}>
                <PlusCircle size={15} />
                New
              </button>
            )}
            {!pasteId && (
              <button className="btn-ghost" onClick={resetPaste}>
                <RotateCcw size={14} />
                Reset
              </button>
            )}
          </div>
        </div>

        {/* Code editor */}
        <div className="code-editor fade-in-2">
          {/* Header bar */}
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
                {title || "untitled.txt"}
              </span>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
              <span style={{ fontSize: 11, color: "#334155" }}>
                {lineCount} lines · {charCount} chars
              </span>
              <button
                className="icon-btn copy"
                onClick={() => {
                  if (!value) return;
                  navigator.clipboard.writeText(value);
                  toast.success("Copied to clipboard");
                }}
                title="Copy content"
              >
                <Copy size={15} />
              </button>
            </div>
          </div>

          {/* Textarea */}
          <textarea
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder={"// Start typing your content here...\n// Supports plain text, code, markdown, and more."}
            className="code-editor-textarea"
            rows={22}
          />

          {/* Footer bar */}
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
            <span style={{ fontSize: 11, color: "#1e3a5f" }}>paste.dev editor</span>
            <div style={{ display: "flex", gap: 16 }}>
              <span style={{ fontSize: 11, color: "#334155" }}>Plain Text</span>
              <span style={{ fontSize: 11, color: "#334155" }}>UTF-8</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
