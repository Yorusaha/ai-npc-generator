"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";

const NPC_CONFIG = {
  "Tavern Keeper": {
    emoji: "🍺",
    image: "/characters/tavern-keeper.webp",
    name: "Aldric",
    title: "Tavern Keeper",
    tagline: "Warm, gossipy, always offering ale",
    accent: "#f59e0b",
    accentBg: "rgba(245,158,11,0.12)",
    accentBorder: "rgba(245,158,11,0.25)",
    accentGlow: "rgba(245,158,11,0.2)",
  },
  Guard: {
    emoji: "⚔️",
    image: "/characters/guard.webp",
    name: "Commander Valen",
    title: "City Guard",
    tagline: "Stern, lawful, suspicious of strangers",
    accent: "#3b82f6",
    accentBg: "rgba(59,130,246,0.12)",
    accentBorder: "rgba(59,130,246,0.25)",
    accentGlow: "rgba(59,130,246,0.2)",
  },
  Wizard: {
    emoji: "🔮",
    image: "/characters/wizard.webp",
    name: "Sylvara",
    title: "Arcane Wizard",
    tagline: "Cryptic, ancient, speaks in riddles",
    accent: "#8b5cf6",
    accentBg: "rgba(139,92,246,0.12)",
    accentBorder: "rgba(139,92,246,0.25)",
    accentGlow: "rgba(139,92,246,0.2)",
  },
  Merchant: {
    emoji: "💰",
    image: "/characters/merchant.webp",
    name: "Petra",
    title: "Merchant",
    tagline: "Shrewd, deal-obsessed, always haggling",
    accent: "#eab308",
    accentBg: "rgba(234,179,8,0.12)",
    accentBorder: "rgba(234,179,8,0.25)",
    accentGlow: "rgba(234,179,8,0.2)",
  },
  Blacksmith: {
    emoji: "🔨",
    image: "/characters/blacksmith.webp",
    name: "Gorin",
    title: "Blacksmith",
    tagline: "Gruff, proud, passionate about craft",
    accent: "#ef4444",
    accentBg: "rgba(239,68,68,0.12)",
    accentBorder: "rgba(239,68,68,0.25)",
    accentGlow: "rgba(239,68,68,0.2)",
  },
};

// ─── Character Select Screen ───────────────────────────────────────────────

function SelectScreen({ onSelect }) {
  const [hovered, setHovered] = useState(null);

  return (
    <div style={{ minHeight: "100vh", background: "#0d0d12", display: "flex", flexDirection: "column" }}>
      {/* Header */}
      <header style={{
        padding: "32px 24px 0",
        textAlign: "center",
        maxWidth: "680px",
        margin: "0 auto",
        width: "100%",
        boxSizing: "border-box",
      }}>
        <div style={{ fontSize: "36px", marginBottom: "12px" }}>🎮</div>
        <h1 style={{
          margin: "0 0 8px",
          fontSize: "clamp(1.4rem, 3.5vw, 1.9rem)",
          fontWeight: 700,
          color: "#f1f5f9",
          letterSpacing: "-0.025em",
        }}>
          AI NPC Dialogue Generator
        </h1>
        <p style={{ margin: 0, color: "#64748b", fontSize: "0.9rem" }}>
          Choose a character to begin your conversation
        </p>
      </header>

      {/* Card grid */}
      <main style={{
        flex: 1,
        maxWidth: "680px",
        width: "100%",
        margin: "32px auto 48px",
        padding: "0 20px",
        boxSizing: "border-box",
      }}>
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(185px, 1fr))",
          gap: "14px",
        }}>
          {Object.entries(NPC_CONFIG).map(([key, cfg]) => {
            const isHovered = hovered === key;
            return (
              <button
                key={key}
                onClick={() => onSelect(key)}
                onMouseEnter={() => setHovered(key)}
                onMouseLeave={() => setHovered(null)}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-start",
                  textAlign: "left",
                  padding: "20px",
                  borderRadius: "16px",
                  cursor: "pointer",
                  transition: "all 0.18s ease",
                  background: isHovered ? cfg.accentBg : "rgba(255,255,255,0.03)",
                  border: `1px solid ${isHovered ? cfg.accentBorder : "rgba(255,255,255,0.07)"}`,
                  boxShadow: isHovered ? `0 0 0 1px ${cfg.accentBorder}, 0 8px 32px ${cfg.accentGlow}` : "none",
                  transform: isHovered ? "translateY(-2px)" : "translateY(0)",
                }}
              >
                {/* Avatar */}
                <div style={{
                  width: "52px",
                  height: "52px",
                  borderRadius: "14px",
                  background: cfg.accentBg,
                  border: `1px solid ${cfg.accentBorder}`,
                  overflow: "hidden",
                  marginBottom: "14px",
                  flexShrink: 0,
                  transition: "all 0.18s ease",
                  boxShadow: isHovered ? `0 0 16px ${cfg.accentGlow}` : "none",
                  position: "relative",
                }}>
                  <Image
                    src={cfg.image}
                    alt={cfg.name}
                    fill
                    style={{ objectFit: "cover" }}
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                </div>

                {/* Name + title */}
                <p style={{ margin: "0 0 2px", fontWeight: 700, fontSize: "0.95rem", color: "#f1f5f9" }}>
                  {cfg.name}
                </p>
                <p style={{ margin: "0 0 10px", fontSize: "0.75rem", color: cfg.accent, fontWeight: 600 }}>
                  {cfg.title}
                </p>
                <p style={{ margin: 0, fontSize: "0.78rem", color: "#64748b", lineHeight: 1.45 }}>
                  {cfg.tagline}
                </p>

                {/* Chat cta */}
                <div style={{
                  marginTop: "16px",
                  fontSize: "0.75rem",
                  color: isHovered ? cfg.accent : "#475569",
                  fontWeight: 600,
                  transition: "color 0.18s",
                }}>
                  Start chatting →
                </div>
              </button>
            );
          })}
        </div>
      </main>
    </div>
  );
}

// ─── Chat Screen ───────────────────────────────────────────────────────────

function ChatScreen({ npcKey, onBack }) {
  const cfg = NPC_CONFIG[npcKey];
  const storageKey = `npc-conversations-${npcKey}`;

  const [playerMessage, setPlayerMessage] = useState("");
  const [messages, setMessages] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const bottomRef = useRef(null);
  const textareaRef = useRef(null);

  // Persist messages to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(storageKey, JSON.stringify(messages));
    } catch {
      // localStorage unavailable (private browsing quota, etc.)
    }
  }, [messages, storageKey]);

  // Scroll to bottom on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  // Auto-resize textarea
  const handleInput = (e) => {
    const el = e.target;
    el.style.height = "auto";
    el.style.height = Math.min(el.scrollHeight, 140) + "px";
    setPlayerMessage(el.value);
  };

  const handleSend = async () => {
    if (!playerMessage.trim() || isLoading) return;

    const userText = playerMessage.trim();
    setPlayerMessage("");
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto";
    }
    setError(null);

    // Optimistically add player message
    setMessages((prev) => [...prev, { role: "player", content: userText }]);
    setIsLoading(true);

    try {
      // Build history for API (exclude the message we just added)
      const history = messages.map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ npcType: npcKey, playerMessage: userText, history }),
      });

      const data = await res.json();

      if (!res.ok) {
        setError(data.error || "Something went wrong.");
        return;
      }

      setMessages((prev) => [
        ...prev,
        { role: "npc", content: data.response, npcName: data.npcName, emoji: data.emoji },
      ]);
    } catch {
      setError("Network error. Please check your connection.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleClear = () => {
    setMessages([]);
    setError(null);
    try { localStorage.removeItem(storageKey); } catch {}
  };

  return (
    <div style={{
      height: "100vh",
      background: "#0d0d12",
      display: "flex",
      flexDirection: "column",
      maxWidth: "720px",
      margin: "0 auto",
    }}>
      {/* ── Top bar ── */}
      <header style={{
        display: "flex",
        alignItems: "center",
        gap: "14px",
        padding: "14px 20px",
        borderBottom: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(13,13,18,0.95)",
        backdropFilter: "blur(12px)",
        flexShrink: 0,
        zIndex: 10,
      }}>
        <button
          onClick={onBack}
          title="Back to character select"
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: "34px",
            height: "34px",
            borderRadius: "10px",
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.08)",
            color: "#94a3b8",
            fontSize: "1rem",
            cursor: "pointer",
            flexShrink: 0,
            transition: "all 0.15s",
          }}
          onMouseEnter={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.09)"; e.currentTarget.style.color = "#f1f5f9"; }}
          onMouseLeave={(e) => { e.currentTarget.style.background = "rgba(255,255,255,0.05)"; e.currentTarget.style.color = "#94a3b8"; }}
        >
          ←
        </button>

        {/* Avatar */}
        <div style={{
          width: "38px",
          height: "38px",
          borderRadius: "12px",
          background: cfg.accentBg,
          border: `1px solid ${cfg.accentBorder}`,
          overflow: "hidden",
          flexShrink: 0,
          position: "relative",
        }}>
          <Image
            src={cfg.image}
            alt={cfg.name}
            fill
            style={{ objectFit: "cover" }}
            onError={(e) => { e.currentTarget.style.display = "none"; }}
          />
        </div>

        <div style={{ flex: 1, minWidth: 0 }}>
          <p style={{ margin: 0, fontWeight: 700, fontSize: "0.95rem", color: "#f1f5f9", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
            {cfg.name}
          </p>
          <p style={{ margin: 0, fontSize: "0.72rem", color: cfg.accent, fontWeight: 600 }}>
            {cfg.title}
          </p>
        </div>

        {/* Clear history button */}
        {messages.length > 0 && (
          <button
            onClick={handleClear}
            title="Clear conversation history"
            style={{
              fontSize: "0.7rem",
              color: "#475569",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
              borderRadius: "8px",
              padding: "4px 10px",
              cursor: "pointer",
              flexShrink: 0,
              transition: "all 0.15s",
            }}
            onMouseEnter={(e) => { e.currentTarget.style.color = "#f87171"; e.currentTarget.style.borderColor = "rgba(239,68,68,0.3)"; }}
            onMouseLeave={(e) => { e.currentTarget.style.color = "#475569"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.07)"; }}
          >
            {Math.floor(messages.length / 2)} exchanges · Clear
          </button>
        )}
      </header>

      {/* ── Messages ── */}
      <div style={{
        flex: 1,
        overflowY: "auto",
        padding: "24px 20px 16px",
        display: "flex",
        flexDirection: "column",
        gap: "4px",
      }}>
        {/* Empty state */}
        {messages.length === 0 && !isLoading && (
          <div style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            gap: "16px",
            color: "#334155",
            paddingBottom: "60px",
          }}>
            <div style={{
              width: "72px",
              height: "72px",
              borderRadius: "20px",
              background: cfg.accentBg,
              border: `1px solid ${cfg.accentBorder}`,
              overflow: "hidden",
              position: "relative",
              flexShrink: 0,
            }}>
              <Image
                src={cfg.image}
                alt={cfg.name}
                fill
                style={{ objectFit: "cover" }}
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            <div style={{ textAlign: "center" }}>
              <p style={{ margin: "0 0 6px", fontWeight: 700, fontSize: "1rem", color: "#475569" }}>
                {cfg.name} is waiting…
              </p>
              <p style={{ margin: 0, fontSize: "0.825rem", color: "#334155" }}>
                {cfg.tagline}
              </p>
            </div>
            <p style={{ margin: 0, fontSize: "0.75rem", color: "#1e293b", marginTop: "8px" }}>
              Type a message below to start the conversation
            </p>
          </div>
        )}

        {/* Message list */}
        {messages.map((msg, i) => {
          const isNpc = msg.role === "npc";
          const isFirst = i === 0 || messages[i - 1].role !== msg.role;
          const isLast = i === messages.length - 1 || messages[i + 1].role !== msg.role;

          return (
            <div
              key={i}
              className="fade-in"
              style={{
                display: "flex",
                gap: "10px",
                justifyContent: isNpc ? "flex-start" : "flex-end",
                alignItems: "flex-end",
                marginTop: isFirst ? "12px" : "2px",
              }}
            >
              {/* NPC avatar — only on last message in a group */}
              {isNpc && (
                <div style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "10px",
                  background: cfg.accentBg,
                  border: `1px solid ${isLast ? cfg.accentBorder : "transparent"}`,
                  overflow: "hidden",
                  flexShrink: 0,
                  position: "relative",
                  opacity: isLast ? 1 : 0,
                  transition: "opacity 0.2s",
                }}>
                  <Image
                    src={cfg.image}
                    alt={cfg.name}
                    fill
                    style={{ objectFit: "cover" }}
                    onError={(e) => { e.currentTarget.style.display = "none"; }}
                  />
                </div>
              )}

              {/* Bubble */}
              <div style={{
                maxWidth: "72%",
                padding: "10px 14px",
                borderRadius: isNpc
                  ? (isFirst ? "16px 16px 16px 4px" : isLast ? "4px 16px 16px 4px" : "4px 16px 16px 4px")
                  : (isFirst ? "16px 16px 4px 16px" : isLast ? "16px 4px 16px 16px" : "16px 4px 16px 16px"),
                fontSize: "0.9rem",
                lineHeight: 1.6,
                ...(isNpc
                  ? {
                      background: "rgba(255,255,255,0.05)",
                      border: "1px solid rgba(255,255,255,0.08)",
                      color: "#e2e8f0",
                    }
                  : {
                      background: `rgba(${cfg.accent.slice(1).match(/.{2}/g).map(h => parseInt(h,16)).join(",")}, 0.18)`,
                      border: `1px solid ${cfg.accentBorder}`,
                      color: "#f1f5f9",
                    }),
              }}>
                {isNpc
                  ? <span style={{ fontStyle: "italic" }}>&ldquo;{msg.content}&rdquo;</span>
                  : msg.content}
              </div>

              {/* Player avatar spacer — only on last in group */}
              {!isNpc && (
                <div style={{
                  width: "32px",
                  height: "32px",
                  borderRadius: "10px",
                  background: isLast ? "rgba(255,255,255,0.06)" : "transparent",
                  border: isLast ? "1px solid rgba(255,255,255,0.1)" : "1px solid transparent",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "16px",
                  flexShrink: 0,
                }}>
                  {isLast ? "🧙" : ""}
                </div>
              )}
            </div>
          );
        })}

        {/* Loading bubble */}
        {isLoading && (
          <div className="fade-in" style={{ display: "flex", gap: "10px", alignItems: "flex-end", marginTop: "12px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "10px",
              background: cfg.accentBg, border: `1px solid ${cfg.accentBorder}`,
              overflow: "hidden", flexShrink: 0, position: "relative",
            }}>
              <Image
                src={cfg.image}
                alt={cfg.name}
                fill
                style={{ objectFit: "cover" }}
                onError={(e) => { e.currentTarget.style.display = "none"; }}
              />
            </div>
            <div style={{
              padding: "12px 18px",
              borderRadius: "16px 16px 16px 4px",
              background: "rgba(255,255,255,0.05)",
              border: "1px solid rgba(255,255,255,0.08)",
              display: "flex",
              gap: "5px",
              alignItems: "center",
            }}>
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  style={{
                    width: "7px",
                    height: "7px",
                    borderRadius: "50%",
                    background: cfg.accent,
                    opacity: 0.7,
                    animation: `bounce 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}

        {/* Error */}
        {error && (
          <div className="fade-in" style={{
            margin: "12px 0",
            padding: "10px 16px",
            borderRadius: "12px",
            background: "rgba(239,68,68,0.08)",
            border: "1px solid rgba(239,68,68,0.25)",
            color: "#f87171",
            fontSize: "0.825rem",
          }}>
            ⚠️ {error}
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* ── Input bar ── */}
      <div style={{
        padding: "12px 16px 20px",
        borderTop: "1px solid rgba(255,255,255,0.06)",
        background: "rgba(13,13,18,0.98)",
        flexShrink: 0,
      }}>
        <div style={{
          display: "flex",
          gap: "10px",
          alignItems: "flex-end",
          background: "rgba(255,255,255,0.04)",
          border: "1px solid rgba(255,255,255,0.09)",
          borderRadius: "16px",
          padding: "10px 12px 10px 16px",
          transition: "border-color 0.2s",
        }}
          onFocusCapture={(e) => e.currentTarget.style.borderColor = cfg.accentBorder}
          onBlurCapture={(e) => e.currentTarget.style.borderColor = "rgba(255,255,255,0.09)"}
        >
          <textarea
            ref={textareaRef}
            value={playerMessage}
            onChange={handleInput}
            onKeyDown={handleKeyDown}
            disabled={isLoading}
            rows={1}
            placeholder={`Message ${cfg.name}…`}
            style={{
              flex: 1,
              background: "transparent",
              border: "none",
              outline: "none",
              resize: "none",
              color: "#e2e8f0",
              fontSize: "0.9rem",
              lineHeight: 1.5,
              fontFamily: "inherit",
              maxHeight: "140px",
              overflowY: "auto",
              alignSelf: "center",
            }}
          />
          <button
            onClick={handleSend}
            disabled={isLoading || !playerMessage.trim()}
            title="Send (Enter)"
            style={{
              width: "36px",
              height: "36px",
              borderRadius: "10px",
              border: "none",
              cursor: isLoading || !playerMessage.trim() ? "not-allowed" : "pointer",
              background: !isLoading && playerMessage.trim()
                ? cfg.accent
                : "rgba(255,255,255,0.07)",
              color: !isLoading && playerMessage.trim() ? "#000" : "#334155",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              flexShrink: 0,
              transition: "all 0.15s",
              fontSize: "15px",
              fontWeight: 700,
            }}
          >
            {isLoading ? "…" : "↑"}
          </button>
        </div>
        <p style={{
          margin: "8px 0 0",
          textAlign: "center",
          fontSize: "0.68rem",
          color: "#1e293b",
        }}>
          Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}

// ─── Root ──────────────────────────────────────────────────────────────────

export default function Home() {
  const [activeNpc, setActiveNpc] = useState(null);

  return (
    <>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); opacity: 0.7; }
          40% { transform: translateY(-6px); opacity: 1; }
        }
      `}</style>

      {activeNpc ? (
        <ChatScreen key={activeNpc} npcKey={activeNpc} onBack={() => setActiveNpc(null)} />
      ) : (
        <SelectScreen onSelect={setActiveNpc} />
      )}
    </>
  );
}
