import { useState, useEffect } from "react";

function formatAnswer(text) {
  let html = text
    .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/\*\*(.*?)\*\*/g, "<strong style='color:#f5c842;font-weight:600'>$1</strong>")
    .replace(/\*(.*?)\*/g, "<em>$1</em>")
    .replace(/^###\s+(.+)$/gm, "<h4 style='font-family:Playfair Display,Georgia,serif;font-size:1rem;font-weight:600;color:#d4a017;margin:1.2rem 0 0.4rem'>$1</h4>")
    .replace(/^##\s+(.+)$/gm, "<h3 style='font-family:Playfair Display,Georgia,serif;font-size:1.1rem;font-weight:600;color:#d4a017;margin:1.2rem 0 0.4rem'>$1</h3>")
    .replace(/^>\s+(.+)$/gm, "<blockquote style='border-left:2px solid #d4a017;padding-left:0.9rem;margin:0.8rem 0;font-style:italic;opacity:0.85'>$1</blockquote>")
    .replace(/^[-•]\s+(.+)$/gm, "<li style='margin-bottom:0.3rem'>$1</li>")
    .replace(/(<li.*<\/li>)/gs, "<ul style='padding-left:1.25rem;margin:0.5rem 0'>$1</ul>")
    .replace(/\n\n+/g, "</p><p style='margin-bottom:0.9rem'>")
    .replace(/\n/g, "<br/>");
  return `<p style='margin-bottom:0.9rem;line-height:1.8'>${html}</p>`;
}

function TypewriterText({ text, onDone }) {
  const [displayed, setDisplayed] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!text) return;
    setDisplayed("");
    setDone(false);
    // Chunk-based reveal for speed (not char-by-char which is too slow)
    const words = text.split(" ");
    let i = 0;
    const step = () => {
      if (i >= words.length) { setDone(true); onDone?.(); return; }
      const chunk = words.slice(i, i + 4).join(" ");
      setDisplayed(prev => prev + (prev ? " " : "") + chunk);
      i += 4;
      setTimeout(step, 28);
    };
    const t = setTimeout(step, 80);
    return () => clearTimeout(t);
  }, [text]);

  return (
    <div className="answer-prose text-sm" style={{ color: "inherit" }}>
      <div dangerouslySetInnerHTML={{ __html: formatAnswer(displayed) }} />
      {!done && <span className="inline-block w-1 h-3.5 ml-0.5 rounded-sm animate-pulse" style={{ background: "#d4a017", verticalAlign: "text-bottom" }} />}
    </div>
  );
}

export default function MessageBubble({ message, darkMode, isLatest }) {
  const [copied, setCopied] = useState(false);
  const [expanded, setExpanded] = useState(true);
  const [typewriterDone, setTypewriterDone] = useState(!isLatest);

  const isUser = message.role === "user";
  const textColor = darkMode ? "#c8d8c0" : "#1a3d2b";

  const handleCopy = () => {
    navigator.clipboard.writeText(message.content).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  if (isUser) {
    return (
      <div className="flex justify-end animate-slide-up" style={{ opacity: 0 }}>
        <div className="max-w-[85%] px-4 py-3 rounded-2xl rounded-tr-sm text-sm" style={{
          background: "linear-gradient(135deg, #1a5c38, #0d3d25)",
          border: "1px solid rgba(212,160,23,0.25)",
          color: "#e8f4ee",
          lineHeight: "1.65",
          fontFamily: "'Lora', Georgia, serif",
          boxShadow: "0 2px 12px rgba(0,0,0,0.3)",
        }}>
          {message.content}
        </div>
      </div>
    );
  }

  // Assistant message
  return (
    <div className="flex justify-start animate-slide-up" style={{ opacity: 0 }}>
      <div className="w-full max-w-[92%]">
        {/* Header bar */}
        <div className="flex items-center gap-2 mb-2 px-1">
          <div className="w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0" style={{
            background: "rgba(212,160,23,0.12)", border: "1px solid rgba(212,160,23,0.3)"
          }}>
            <svg viewBox="0 0 48 48" className="w-3 h-3" fill="#d4a017">
              <path d="M24 6C14.059 6 6 14.059 6 24s8.059 18 18 18c3.537 0 6.844-.02 9.6-2.4A14 14 0 0118 24a14 14 0 0114.4-13.9C29.844 6.02 27.537 6 24 6z"/>
            </svg>
          </div>
          <span className="text-xs font-display font-semibold" style={{ color: "#d4a017" }}>NūrAI</span>
          {message.timestamp && (
            <span className="text-xs" style={{ color: "rgba(200,216,192,0.3)" }}>
              {message.timestamp.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })}
            </span>
          )}
          <div className="flex-1" />
          {/* Actions */}
          <div className="flex items-center gap-1.5">
            <button onClick={handleCopy} className="flex items-center gap-1 px-2 py-1 rounded-md text-xs transition-all duration-150" style={{
              background: copied ? "rgba(16,185,129,0.12)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${copied ? "rgba(16,185,129,0.3)" : "rgba(255,255,255,0.07)"}`,
              color: copied ? "#6ee7b7" : "rgba(200,216,192,0.4)",
            }}>
              {copied ? (
                <><svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor"><path d="M13.854 3.646a.5.5 0 010 .708l-7 7a.5.5 0 01-.708 0l-3.5-3.5a.5.5 0 11.708-.708L6.5 10.293l6.646-6.647a.5.5 0 01.708 0z"/></svg>Copied</>
              ) : (
                <><svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor"><path d="M4 1.5H3a2 2 0 00-2 2V14a2 2 0 002 2h10a2 2 0 002-2V3.5a2 2 0 00-2-2h-1v1h1a1 1 0 011 1V14a1 1 0 01-1 1H3a1 1 0 01-1-1V3.5a1 1 0 011-1h1v-1z"/><path d="M9.5 1a.5.5 0 01.5.5v1a.5.5 0 01-.5.5h-3a.5.5 0 01-.5-.5v-1a.5.5 0 01.5-.5h3zm-3-1A1.5 1.5 0 005 1.5v1A1.5 1.5 0 006.5 4h3A1.5 1.5 0 0011 2.5v-1A1.5 1.5 0 009.5 0h-3z"/></svg>Copy</>
              )}
            </button>
            <button onClick={() => setExpanded(e => !e)} className="w-6 h-6 flex items-center justify-center rounded-md transition-all duration-150" style={{
              background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)",
              color: "rgba(200,216,192,0.35)",
            }}>
              <svg viewBox="0 0 16 16" className="w-3 h-3" fill="currentColor" style={{ transform: expanded ? "none" : "rotate(180deg)", transition: "transform 0.2s" }}>
                <path d="M7.646 4.646a.5.5 0 01.708 0l6 6a.5.5 0 01-.708.708L8 5.707l-5.646 5.647a.5.5 0 01-.708-.708l6-6z"/>
              </svg>
            </button>
          </div>
        </div>

        {/* Content card */}
        {expanded && (
          <div className="rounded-2xl rounded-tl-sm overflow-hidden" style={{
            background: darkMode ? "rgba(16,45,30,0.55)" : "rgba(255,255,255,0.75)",
            border: `1px solid ${darkMode ? "rgba(212,160,23,0.15)" : "rgba(212,160,23,0.25)"}`,
            boxShadow: darkMode ? "0 4px 24px rgba(0,0,0,0.35)" : "0 4px 24px rgba(0,0,0,0.08)",
            backdropFilter: "blur(8px)",
          }}>
            <div className="h-0.5" style={{ background: "linear-gradient(90deg, transparent, rgba(212,160,23,0.3), transparent)" }} />
            <div className="px-5 py-4" style={{ color: textColor }}>
              {isLatest && !typewriterDone ? (
                <TypewriterText text={message.content} onDone={() => setTypewriterDone(true)} />
              ) : (
                <div className="answer-prose text-sm" style={{ color: textColor }}
                  dangerouslySetInnerHTML={{ __html: formatAnswer(message.content) }} />
              )}
            </div>
            {/* Disclaimer */}
            <div className="px-5 pb-4">
              <div className="flex items-start gap-2 rounded-lg px-3 py-2" style={{
                background: "rgba(212,160,23,0.05)", border: "1px solid rgba(212,160,23,0.1)"
              }}>
                <svg viewBox="0 0 16 16" className="w-3 h-3 flex-shrink-0 mt-0.5" fill="#d4a017" opacity="0.6">
                  <path d="M8 15A7 7 0 118 1a7 7 0 010 14zm0 1A8 8 0 108 0a8 8 0 000 16z"/>
                  <path d="M7.002 11a1 1 0 112 0 1 1 0 01-2 0zM7.1 4.995a.905.905 0 111.8 0l-.35 3.507a.552.552 0 01-1.1 0L7.1 4.995z"/>
                </svg>
                <p className="text-xs" style={{ color: "rgba(200,216,192,0.45)", fontStyle: "italic" }}>
                  For important matters, consult a qualified Islamic scholar.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
