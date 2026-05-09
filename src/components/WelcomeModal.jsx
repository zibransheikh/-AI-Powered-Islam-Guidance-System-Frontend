import { useEffect } from "react";

export default function WelcomeModal({ onClose }) {
  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/85 backdrop-blur-md animate-fade-in" onClick={onClose} />
      <div className="relative max-w-md w-full animate-modal-in">
        {/* Gold border frame */}
        <div className="absolute -inset-px rounded-2xl" style={{
          background: "linear-gradient(135deg, #d4a017 0%, #1a3d2b 40%, #d4a017 70%, #f5c842 100%)"
        }} />
        <div className="relative rounded-2xl overflow-hidden" style={{
          background: "linear-gradient(160deg, #0d2218 0%, #091510 100%)"
        }}>
          <div className="h-0.5 w-full" style={{ background: "linear-gradient(90deg, transparent, #d4a017, #f5c842, #d4a017, transparent)" }} />
          <div className="absolute inset-0 pattern-bg opacity-20 pointer-events-none" />

          <div className="relative px-8 py-8 text-center">
            {/* Ornament */}
            <div className="flex items-center justify-center gap-3 mb-5">
              <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,23,0.4))" }} />
              <svg viewBox="0 0 48 48" className="w-9 h-9" fill="none">
                <path d="M24 6C14.059 6 6 14.059 6 24s8.059 18 18 18c3.537 0 6.844-.02 9.6-2.4A14 14 0 0118 24a14 14 0 0114.4-13.9C29.844 6.02 27.537 6 24 6z" fill="#d4a017" opacity="0.9"/>
                <path d="M35 10l1.2 3.7L40 15l-3.8 1.3L35 20l-1.2-3.7L30 15l3.8-1.3z" fill="#f5c842"/>
              </svg>
              <div className="flex-1 h-px" style={{ background: "linear-gradient(90deg, rgba(212,160,23,0.4), transparent)" }} />
            </div>

            <div className="mb-2" style={{ fontFamily: "'Scheherazade New', serif", fontSize: "1.5rem", color: "#f5c842" }}>
              بِسْمِ اللهِ الرَّحْمٰنِ الرَّحِيْمِ
            </div>
            <h2 className="text-2xl font-display font-semibold mb-1" style={{ color: "#f0e4c2" }}>
              Assalamu Alaikum 🤍
            </h2>
            <p className="text-xs mb-6" style={{ color: "rgba(212,160,23,0.6)", fontStyle: "italic" }}>Peace be upon you</p>

            <div className="rounded-xl p-4 mb-5 text-left space-y-3" style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(212,160,23,0.14)"
            }}>
              <p style={{ color: "#c8d8c0", lineHeight: "1.75", fontSize: "0.93rem" }}>
                Welcome to <strong style={{ color: "#f5c842" }}>NūrAI</strong> — your Islamic knowledge companion. Explore answers from the{" "}
                <span style={{ color: "#f5c842" }}>Qur'an</span>,{" "}
                <span style={{ color: "#f5c842" }}>Hadith</span>,{" "}
                <span style={{ color: "#f5c842" }}>Tafsir</span>, and scholarly sources through AI.
              </p>
              <div className="flex gap-3 pt-1 rounded-lg p-3" style={{ background: "rgba(212,160,23,0.06)", border: "1px solid rgba(212,160,23,0.12)" }}>
                <svg viewBox="0 0 20 20" className="w-4 h-4 flex-shrink-0 mt-0.5" fill="#d4a017" opacity="0.8">
                  <path fillRule="evenodd" d="M8.257 3.099c.765-1.36 2.722-1.36 3.486 0l5.58 9.92c.75 1.334-.213 2.98-1.742 2.98H4.42c-1.53 0-2.493-1.646-1.743-2.98l5.58-9.92zM11 13a1 1 0 11-2 0 1 1 0 012 0zm-1-8a1 1 0 00-1 1v3a1 1 0 002 0V6a1 1 0 00-1-1z" clipRule="evenodd"/>
                </svg>
                <p style={{ color: "rgba(200,216,192,0.65)", lineHeight: "1.65", fontSize: "0.83rem", fontStyle: "italic" }}>
                  AI can make mistakes. For important religious matters, always consult a qualified Islamic scholar.
                </p>
              </div>
            </div>

            <button onClick={onClose} className="w-full py-3.5 rounded-xl font-display font-semibold text-base tracking-wide transition-all duration-200 active:scale-95 hover:brightness-110" style={{
              background: "linear-gradient(135deg, #1a5c38, #0d3d25)",
              color: "#f5c842",
              border: "1px solid rgba(212,160,23,0.35)",
              boxShadow: "0 4px 24px rgba(0,0,0,0.4), inset 0 1px 0 rgba(212,160,23,0.2)",
            }}>
              Enter — بسم الله
            </button>
          </div>
          <div className="h-0.5 w-full" style={{ background: "linear-gradient(90deg, transparent, #d4a017, #f5c842, #d4a017, transparent)" }} />
        </div>
      </div>
    </div>
  );
}
