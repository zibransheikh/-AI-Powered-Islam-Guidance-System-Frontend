import { useState, useCallback, useRef } from "react";

const API_URL = "https://zikh-nurai-backend.hf.space/api/ask";

export function useIslamicAI() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [conversation, setConversation] = useState([]);
  const abortRef = useRef(null);

  const ask = useCallback(async (query) => {
    if (!query.trim()) return;

    // Cancel any in-flight request
    abortRef.current?.abort();
    abortRef.current = new AbortController();

    const userMsg = { role: "user", content: query.trim(), id: Date.now() };

    setIsLoading(true);
    setError(null);
    // Add user message immediately
    setConversation(prev => [...prev, userMsg]);

    try {
      const response = await fetch(API_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: query.trim() }),
        signal: abortRef.current.signal,
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.detail || `Server error: ${response.status}`);
      }

      const data = await response.json();
      if (!data.answer) throw new Error("Unexpected response format from server.");

      const assistantMsg = {
        role: "assistant",
        content: data.answer,
        id: Date.now() + 1,
        timestamp: new Date(),
      };
      setConversation(prev => [...prev, assistantMsg]);
    } catch (err) {
      if (err.name === "AbortError") return;
      const msg = err.message?.includes("fetch")
        ? "Unable to connect. Please ensure the backend is running at http://localhost:8000."
        : err.message || "An unexpected error occurred.";
      setError(msg);
      // Remove the optimistic user message on error
      setConversation(prev => prev.filter(m => m.id !== userMsg.id));
    } finally {
      setIsLoading(false);
    }
  }, []);

  const clearConversation = useCallback(() => {
    abortRef.current?.abort();
    setConversation([]);
    setError(null);
  }, []);

  return { ask, isLoading, error, conversation, clearConversation };
}
