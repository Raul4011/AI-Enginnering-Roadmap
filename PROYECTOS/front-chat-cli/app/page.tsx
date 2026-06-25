"use client";

import { useState } from "react";
import ReactMarkdown from "react-markdown";

type Message = {
  role: "user" | "assistant";
  content: string;
};

export default function Home() {
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [loading, setLoading] = useState(false);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const updatedMessages: Message[] = [
      ...messages,
      {
        role: "user",
        content: input,
      },
    ];

    setMessages(updatedMessages);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("http://localhost:3001/chat", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          messages: updatedMessages,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: data.reply,
        },
      ]);
    } catch (error) {
      console.error(error);

      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: "❌ Ocurrió un error al contactar con la IA.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        maxWidth: 800,
        margin: "40px auto",
        padding: 20,
        backgroundColor: "#f8fafc",
        borderRadius: 12,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2
        style={{
          color: "#2563eb",
          marginBottom: 20,
        }}
      >
        Chat IA
      </h2>

      <div
        style={{
          border: "1px solid #cbd5e1",
          height: 500,
          overflowY: "auto",
          padding: 16,
          marginBottom: 16,
          backgroundColor: "#ffffff",
          borderRadius: 8,
        }}
      >
        {messages.length === 0 && (
          <p style={{ color: "#64748b" }}>
            Escribe algo para comenzar...
          </p>
        )}

        {messages.map((m, i) => (
          <div
            key={i}
            style={{
              marginBottom: 12,
              padding: 12,
              borderRadius: 8,
              backgroundColor:
                m.role === "user"
                  ? "#dbeafe"
                  : "#e0f2fe",
            }}
          >
            <strong
              style={{
                color:
                  m.role === "user"
                    ? "#1d4ed8"
                    : "#0369a1",
              }}
            >
              {m.role === "user" ? "Tú" : "IA"}
            </strong>

            <div
              style={{
                color: "#0f172a",
                marginTop: 4,
              }}
            >
              <ReactMarkdown>
                {m.content}
              </ReactMarkdown>
            </div>
          </div>
        ))}

        {loading && (
          <div
            style={{
              marginBottom: 12,
              padding: 12,
              borderRadius: 8,
              backgroundColor: "#f1f5f9",
              color: "#64748b",
              fontStyle: "italic",
            }}
          >
            🤖 Pensando...
          </div>
        )}
      </div>

      <div
        style={{
          display: "flex",
          gap: 10,
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Escribe un mensaje..."
          style={{
            flex: 1,
            padding: 12,
            borderRadius: 8,
            border: "1px solid #cbd5e1",
            backgroundColor: "#ffffff",
            color: "#0f172a",
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          style={{
            padding: "12px 20px",
            backgroundColor:
              loading ? "#94a3b8" : "#2563eb",
            color: "white",
            border: "none",
            borderRadius: 8,
            cursor:
              loading ? "not-allowed" : "pointer",
          }}
        >
          {loading ? "Pensando..." : "Enviar"}
        </button>
      </div>
    </div>
  );
}