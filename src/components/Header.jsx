export default function Header({ darkMode, onToggleDark, onClear, hasConversation }) {
  return (
    <header className="w-full flex items-center justify-between px-5 py-4 sticky top-0 z-30" style={{
      background: darkMode ? "rgba(8,15,12,0.85)" : "rgba(253,250,243,0.85)",
      backdropFilter: "blur(16px)",
      borderBottom: `1px solid ${darkMode ? "rgba(212,160,23,0.1)" : "rgba(212,160,23,0.2)"}`,
    }}>
      {/* Logo */}
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg flex items-center justify-center" style={{
          background: "rgba(212,160,23,0.12)", border: "1px solid rgba(212,160,23,0.25)"
        }}>
          <svg viewBox="0 0 48 48" className="w-5 h-5" fill="none">
            <path d="M24 6C14.059 6 6 14.059 6 24s8.059 18 18 18c3.537 0 6.844-.02 9.6-2.4A14 14 0 0118 24a14 14 0 0114.4-13.9C29.844 6.02 27.537 6 24 6z" fill="#d4a017"/>
            <path d="M35 10l1.2 3.7L40 15l-3.8 1.3L35 20l-1.2-3.7L30 15l3.8-1.3z" fill="#f5c842"/>
          </svg>
        </div>
        <div>
          <div className="font-display font-semibold text-sm leading-tight" style={{ color: darkMode ? "#f0e4c2" : "#1a3d2b" }}>NūrAI</div>
          <div className="text-xs" style={{ color: "rgba(212,160,23,0.55)" }}>Islamic Knowledge Assistant</div>
        </div>
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-2">
        {hasConversation && (
          <button onClick={onClear} className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs transition-all duration-150" style={{
            background: "rgba(220,38,38,0.07)", border: "1px solid rgba(220,38,38,0.2)",
            color: "rgba(248,113,113,0.7)"
          }}
          onMouseEnter={e => e.currentTarget.style.background = "rgba(220,38,38,0.12)"}
          onMouseLeave={e => e.currentTarget.style.background = "rgba(220,38,38,0.07)"}>
            <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor">
              <path d="M5.5 5.5A.5.5 0 016 6v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm2.5 0a.5.5 0 01.5.5v6a.5.5 0 01-1 0V6a.5.5 0 01.5-.5zm3 .5a.5.5 0 00-1 0v6a.5.5 0 001 0V6z"/>
              <path fillRule="evenodd" d="M14.5 3a1 1 0 01-1 1H13v9a2 2 0 01-2 2H5a2 2 0 01-2-2V4h-.5a1 1 0 010-2h3a1 1 0 011-1h2a1 1 0 011 1h3a1 1 0 011 1zM4.118 4L4 4.059V13a1 1 0 001 1h6a1 1 0 001-1V4.059L11.882 4H4.118z" clipRule="evenodd"/>
            </svg>
            Clear
          </button>
        )}

        <button onClick={onToggleDark} className="w-9 h-9 rounded-lg flex items-center justify-center transition-all duration-200" style={{
          background: darkMode ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)",
          border: `1px solid ${darkMode ? "rgba(255,255,255,0.08)" : "rgba(0,0,0,0.1)"}`,
        }} title={darkMode ? "Light mode" : "Dark mode"}>
          {darkMode ? (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#d4a017" strokeWidth="2">
              <circle cx="12" cy="12" r="5"/>
              <path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/>
            </svg>
          ) : (
            <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="#1a5c38" strokeWidth="2">
              <path d="M21 12.79A9 9 0 1111.21 3 7 7 0 0021 12.79z"/>
            </svg>
          )}
        </button>

        <div className="hidden sm:block" style={{ fontFamily: "'Scheherazade New', serif", fontSize: "1.1rem", color: "rgba(212,160,23,0.45)", lineHeight: 1 }}>
          نُورٌ
        </div>
      </div>
    </header>
  );
}
