import { useRef, useEffect } from "react";

const CATEGORIES = [
  { label: "Qur'an", icon: "📖", color: "rgba(212,160,23,0.7)" },
  { label: "Hadith", icon: "📜", color: "rgba(16,185,129,0.7)" },
  { label: "Fiqh", icon: "⚖️", color: "rgba(99,102,241,0.7)" },
  { label: "Aqeedah", icon: "🌙", color: "rgba(245,158,11,0.7)" },
  { label: "Duas", icon: "🤲", color: "rgba(236,72,153,0.7)" },
  { label: "Seerah", icon: "🕌", color: "rgba(59,130,246,0.7)" },
];

export default function InputBar({ value, onChange, onSubmit, isLoading, darkMode }) {
  const ref = useRef(null);

  useEffect(() => { ref.current?.focus(); }, []);

  const handleKey = (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); onSubmit(); }
  };

  const handleCategory = (cat) => {
    const suggestion = `Tell me about ${cat.label} in Islam`;
    onChange(suggestion);
    ref.current?.focus();
  };

  const borderColor = darkMode ? "rgba(212,160,23,0.2)" : "rgba(212,160,23,0.35)";
  const inputBg = darkMode ? "rgba(12,35,22,0.7)" : "rgba(255,255,255,0.9)";
  const textColor = darkMode ? "#c8d8c0" : "#1a3d2b";

  return (
    <div className="w-full max-w-2xl mx-auto px-4">
      {/* Category chips */}
      <div className="flex gap-2 mb-3 overflow-x-auto pb-1 scrollbar-thin">
        {CATEGORIES.map((cat) => (
          <button key={cat.label} onClick={() => handleCategory(cat)}
            className="flex-shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs transition-all duration-150 active:scale-95"
            style={{
              background: darkMode ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.04)",
              border: `1px solid ${borderColor}`,
              color: darkMode ? "rgba(200,216,192,0.55)" : "rgba(26,61,43,0.6)",
            }}
            onMouseEnter={e => { e.currentTarget.style.borderColor = cat.color; e.currentTarget.style.color = cat.color; }}
            onMouseLeave={e => { e.currentTarget.style.borderColor = borderColor; e.currentTarget.style.color = darkMode ? "rgba(200,216,192,0.55)" : "rgba(26,61,43,0.6)"; }}>
            <span>{cat.icon}</span>
            {cat.label}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="rounded-2xl p-3 flex gap-3 items-end" style={{
        background: darkMode ? "rgba(16,45,30,0.6)" : "rgba(255,255,255,0.75)",
        border: `1px solid ${borderColor}`,
        boxShadow: darkMode ? "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,160,23,0.08)" : "0 4px 24px rgba(0,0,0,0.08)",
        backdropFilter: "blur(12px)",
      }}>
        <textarea ref={ref} value={value} onChange={e => onChange(e.target.value)} onKeyDown={handleKey}
          placeholder="Ask any Islamic question..." rows={2} disabled={isLoading}
          className="flex-1 resize-none rounded-xl px-4 py-3 text-sm outline-none transition-all duration-200 scrollbar-thin"
          style={{
            background: inputBg,
            border: `1px solid ${borderColor}`,
            color: textColor,
            lineHeight: "1.6",
            fontFamily: "'Lora', Georgia, serif",
            maxHeight: "120px",
          }}
          onFocus={e => e.target.style.borderColor = "rgba(212,160,23,0.5)"}
          onBlur={e => e.target.style.borderColor = borderColor}
        />

        <button onClick={onSubmit} disabled={isLoading || !value.trim()}
          className="flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center transition-all duration-200 active:scale-95"
          style={{
            background: isLoading || !value.trim() ? "rgba(212,160,23,0.1)" : "linear-gradient(135deg, #1a5c38, #0d3d25)",
            border: `1px solid ${isLoading || !value.trim() ? "rgba(212,160,23,0.15)" : "rgba(212,160,23,0.4)"}`,
            cursor: isLoading || !value.trim() ? "not-allowed" : "pointer",
            boxShadow: isLoading || !value.trim() ? "none" : "0 2px 12px rgba(0,0,0,0.3)",
          }}>
          {isLoading ? (
            <div className="w-4 h-4 rounded-full animate-spin-slow"
              style={{ border: "2px solid rgba(212,160,23,0.2)", borderTopColor: "#d4a017" }} />
          ) : (
            <svg viewBox="0 0 20 20" className="w-4 h-4" fill="none"
              stroke={value.trim() ? "#d4a017" : "rgba(212,160,23,0.3)"} strokeWidth="2.5">
              <path d="M2 10l16 0M12 4l6 6-6 6"/>
            </svg>
          )}
        </button>
      </div>

      <div className="flex items-center justify-between mt-2 px-1">
        <span className="text-xs" style={{ color: "rgba(200,216,192,0.25)" }}>
          Enter to send · Shift+Enter for new line
        </span>
        <span className="text-xs" style={{ color: value.length > 450 ? "#f87171" : "rgba(200,216,192,0.2)" }}>
          {value.length}/500
        </span>
      </div>
    </div>
  );
}
