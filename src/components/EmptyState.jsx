const SUGGESTIONS = [
  { q: "What does the Quran say about patience in times of hardship?", cat: "Qur'an" },
  { q: "What are the conditions for a valid prayer (Salah)?", cat: "Fiqh" },
  { q: "What is the significance of Laylatul Qadr?", cat: "Qur'an" },
  { q: "Explain the concept of Tawakkul (reliance on Allah)", cat: "Aqeedah" },
  { q: "What are the most important Duas for daily life?", cat: "Duas" },
  { q: "Tell me about the life of Prophet Muhammad ﷺ", cat: "Seerah" },
];

export default function EmptyState({ onSuggest, darkMode }) {
  const textColor = darkMode ? "#c8d8c0" : "#1a3d2b";

  return (
    <div className="flex flex-col items-center justify-center flex-1 py-12 px-4 animate-fade-in">
      {/* Crescent icon */}
      <div className="relative w-20 h-20 flex items-center justify-center mb-6">
        <div className="absolute inset-0 rounded-full animate-breathe" style={{
          background: "radial-gradient(circle, rgba(212,160,23,0.1), transparent)",
          border: "1px solid rgba(212,160,23,0.12)"
        }} />
        <svg viewBox="0 0 48 48" className="w-12 h-12" fill="none">
          <path d="M24 6C14.059 6 6 14.059 6 24s8.059 18 18 18c3.537 0 6.844-.02 9.6-2.4A14 14 0 0118 24a14 14 0 0114.4-13.9C29.844 6.02 27.537 6 24 6z" fill="#d4a017" opacity="0.8"/>
          <path d="M35 10l1.2 3.7L40 15l-3.8 1.3L35 20l-1.2-3.7L30 15l3.8-1.3z" fill="#f5c842"/>
        </svg>
      </div>

      <h2 className="font-display text-2xl font-semibold mb-1" style={{ color: textColor }}>
        How can I help you today?
      </h2>
      <div className="mb-1" style={{ fontFamily: "'Scheherazade New', serif", fontSize: "1.2rem", color: "rgba(212,160,23,0.5)" }}>
        كَيفَ يُمكِنُنِي مُساعَدَتُكَ؟
      </div>
      <p className="text-sm mb-8 text-center max-w-sm" style={{ color: darkMode ? "rgba(200,216,192,0.4)" : "rgba(26,61,43,0.5)", lineHeight: 1.7 }}>
        Ask me anything about the Qur'an, Hadith, Islamic jurisprudence, history, or daily spiritual guidance.
      </p>

      {/* Suggestion cards */}
      <div className="w-full max-w-2xl grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {SUGGESTIONS.map((s, i) => (
          <button key={i} onClick={() => onSuggest(s.q)}
            className="text-left px-4 py-3 rounded-xl transition-all duration-150 active:scale-98 group"
            style={{
              background: darkMode ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)",
              border: `1px solid ${darkMode ? "rgba(212,160,23,0.1)" : "rgba(212,160,23,0.2)"}`,
              animationDelay: `${i * 0.06}s`,
            }}
            onMouseEnter={e => { e.currentTarget.style.background = darkMode ? "rgba(212,160,23,0.06)" : "rgba(212,160,23,0.06)"; e.currentTarget.style.borderColor = "rgba(212,160,23,0.3)"; }}
            onMouseLeave={e => { e.currentTarget.style.background = darkMode ? "rgba(255,255,255,0.03)" : "rgba(0,0,0,0.03)"; e.currentTarget.style.borderColor = darkMode ? "rgba(212,160,23,0.1)" : "rgba(212,160,23,0.2)"; }}>
            <div className="flex items-start justify-between gap-2 mb-1">
              <p className="text-xs font-semibold" style={{ color: "#d4a017" }}>{s.cat}</p>
              <svg viewBox="0 0 16 16" className="w-3 h-3 flex-shrink-0 mt-0.5 opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="rgba(212,160,23,0.6)" strokeWidth="2">
                <path d="M3 8h10M9 4l4 4-4 4"/>
              </svg>
            </div>
            <p className="text-xs leading-relaxed" style={{ color: darkMode ? "rgba(200,216,192,0.6)" : "rgba(26,61,43,0.65)" }}>
              {s.q}
            </p>
          </button>
        ))}
      </div>
    </div>
  );
}
