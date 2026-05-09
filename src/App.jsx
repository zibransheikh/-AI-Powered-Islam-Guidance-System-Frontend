import { useState, useEffect, useRef } from "react";
import WelcomeModal from "./components/WelcomeModal";
import Header from "./components/Header";
import MessageBubble from "./components/MessageBubble";
import InputBar from "./components/InputBar";
import EmptyState from "./components/EmptyState";
import { useIslamicAI } from "./hooks/useIslamicAI";

export default function App() {
  const [showModal, setShowModal] = useState(false);
  const [darkMode, setDarkMode] = useState(true);
  const [input, setInput] = useState("");
  const bottomRef = useRef(null);

  const { ask, isLoading, error, conversation, clearConversation } = useIslamicAI();

  useEffect(() => {
    const seen = localStorage.getItem("islamic-ai-welcomed");
    if (!seen) setShowModal(true);
  }, []);

  // Auto-scroll to bottom on new messages
  useEffect(() => {
    if (conversation.length > 0) {
      setTimeout(() => bottomRef.current?.scrollIntoView({ behavior: "smooth" }), 80);
    }
  }, [conversation.length, isLoading]);

  const handleClose = () => {
    localStorage.setItem("islamic-ai-welcomed", "true");
    setShowModal(false);
  };

  const handleSubmit = () => {
    const q = input.trim();
    if (!q || isLoading) return;
    setInput("");
    ask(q);
  };

  const handleSuggest = (text) => {
    setInput(text);
    // Small delay so user can see the suggestion fill in, then auto-submit
    setTimeout(() => {
      setInput("");
      ask(text);
    }, 180);
  };

  const bg = darkMode
    ? "linear-gradient(160deg, #080f0c 0%, #0d1f18 50%, #091510 100%)"
    : "linear-gradient(160deg, #f8f2e0 0%, #fdfaf3 50%, #f0e4c2 100%)";

  return (
    <div style={{ minHeight: "100vh", background: bg, transition: "background 0.4s ease" }}>
      {/* Pattern overlay */}
      <div className="fixed inset-0 pattern-bg pointer-events-none" style={{ opacity: darkMode ? 0.5 : 0.4 }} />

      {/* Ambient glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[600px] h-64 blur-3xl" style={{
          background: "radial-gradient(ellipse, rgba(212,160,23,0.05) 0%, transparent 70%)"
        }} />
        <div className="absolute bottom-32 right-0 w-80 h-80 blur-3xl" style={{
          background: "radial-gradient(circle, rgba(16,185,129,0.03) 0%, transparent 70%)"
        }} />
      </div>

      {showModal && <WelcomeModal onClose={handleClose} />}

      {/* Main layout: sticky header + scrollable chat + sticky input */}
      <div className="relative flex flex-col" style={{ height: "100dvh" }}>

        <Header
          darkMode={darkMode}
          onToggleDark={() => setDarkMode(d => !d)}
          onClear={clearConversation}
          hasConversation={conversation.length > 0}
        />

        {/* Chat area */}
        <div className="flex-1 overflow-y-auto scrollbar-thin" style={{ overscrollBehavior: "contain" }}>
          {conversation.length === 0 && !isLoading ? (
            <EmptyState onSuggest={handleSuggest} darkMode={darkMode} />
          ) : (
            <div className="max-w-2xl mx-auto px-4 py-6 space-y-5">
              {conversation.map((msg, i) => (
                <MessageBubble
                  key={msg.id}
                  message={msg}
                  darkMode={darkMode}
                  isLatest={i === conversation.length - 1 && msg.role === "assistant"}
                />
              ))}

              {/* Loading bubble */}
              {isLoading && (
                <div className="flex justify-start animate-fade-in">
                  <div className="flex items-center gap-3 px-5 py-4 rounded-2xl rounded-tl-sm" style={{
                    background: darkMode ? "rgba(16,45,30,0.55)" : "rgba(255,255,255,0.75)",
                    border: `1px solid ${darkMode ? "rgba(212,160,23,0.15)" : "rgba(212,160,23,0.25)"}`,
                    backdropFilter: "blur(8px)",
                  }}>
                    <div className="relative w-6 h-6">
                      <div className="w-6 h-6 rounded-full animate-spin-slow" style={{
                        border: "2px solid rgba(212,160,23,0.15)", borderTopColor: "#d4a017"
                      }} />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#d4a017", opacity: 0.6 }} />
                      </div>
                    </div>
                    <div>
                      <p className="text-xs font-display font-semibold" style={{ color: "#d4a017" }}>NūrAI is thinking</p>
                      <p className="text-xs mt-0.5" style={{ color: "rgba(200,216,192,0.35)" }}>Searching Islamic sources…</p>
                    </div>
                  </div>
                </div>
              )}

              {/* Error */}
              {error && !isLoading && (
                <div className="flex justify-start animate-slide-up" style={{ opacity: 0 }}>
                  <div className="flex items-start gap-3 px-4 py-3 rounded-xl" style={{
                    background: "rgba(220,38,38,0.08)", border: "1px solid rgba(220,38,38,0.25)", maxWidth: "90%"
                  }}>
                    <svg viewBox="0 0 20 20" className="w-4 h-4 flex-shrink-0 mt-0.5" fill="#f87171">
                      <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/>
                    </svg>
                    <div>
                      <p className="text-sm font-semibold" style={{ color: "#f87171" }}>Connection Error</p>
                      <p className="text-xs mt-0.5 leading-relaxed" style={{ color: "rgba(248,113,113,0.65)" }}>{error}</p>
                    </div>
                  </div>
                </div>
              )}

              <div ref={bottomRef} className="h-2" />
            </div>
          )}
        </div>

        {/* Sticky input */}
        <div className="flex-shrink-0 py-4" style={{
          background: darkMode ? "rgba(8,15,12,0.9)" : "rgba(253,250,243,0.9)",
          backdropFilter: "blur(16px)",
          borderTop: `1px solid ${darkMode ? "rgba(212,160,23,0.1)" : "rgba(212,160,23,0.18)"}`,
        }}>
          <InputBar
            value={input}
            onChange={setInput}
            onSubmit={handleSubmit}
            isLoading={isLoading}
            darkMode={darkMode}
          />
        </div>
      </div>
    </div>
  );
}
