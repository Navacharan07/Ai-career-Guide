"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function DashboardPage() {
  const router = useRouter();
  const [name, setName] = useState("User");
  const [loading, setLoading] = useState(true);

  // 🔐 AUTH CHECK (JWT via API)
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const res = await fetch("/api/auth/me", {
          method: "GET",
          credentials: "include",
        });

        const data = await res.json();

        if (!res.ok) {
          router.replace("/login");
          return;
        }

        setName(data.user?.name || "User");
      } catch (err) {
        router.replace("/login");
      } finally {
        setLoading(false);
      }
    };

    checkAuth();
  }, [router]);

  // 🚪 LOGOUT
  const handleLogout = async () => {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
      });
    } catch (err) {
      console.log("Logout error", err);
    }

    router.replace("/login");
  };

  // 🎨 CARD STYLE
  const cardStyle: React.CSSProperties = {
    background: "rgba(255,255,255,0.06)",
    border: "1px solid rgba(255,255,255,0.15)",
    borderRadius: "18px",
    padding: "25px",
    cursor: "pointer",
    transition: "0.3s",
    backdropFilter: "blur(12px)",
  };

  if (loading) {
    return (
      <div
        style={{
          minHeight: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          background: "#0f172a",
          color: "white",
        }}
      >
        Loading Dashboard...
      </div>
    );
  }

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#111827,#1f2937)",
        color: "white",
        padding: "30px",
      }}
    >
      {/* HEADER */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "30px",
        }}
      >
        <div>
          <h1 style={{ fontSize: "28px" }}>
            🚀 AI Career Guide Dashboard
          </h1>

          <p style={{ opacity: 0.8 }}>
            Welcome, <b>{name}</b> 👋
          </p>
        </div>

        <button
          onClick={handleLogout}
          style={{
            padding: "10px 16px",
            background: "#ef4444",
            border: "none",
            borderRadius: "10px",
            color: "white",
            cursor: "pointer",
            fontWeight: "bold",
          }}
        >
          🚪 Logout
        </button>
      </div>

      {/* 2x2 GRID */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(2, 1fr)",
          gap: "20px",
          maxWidth: "1000px",
          margin: "auto",
        }}
      >
        <div style={cardStyle} onClick={() => router.push("/chat")}>
          💬 AI Chatbot
        </div>

        <div style={cardStyle} onClick={() => router.push("/roadmap")}>
          🗺 Career Roadmap
        </div>

        <div style={cardStyle} onClick={() => router.push("/resume")}>
          📄 Resume Analyzer
        </div>

        <div style={cardStyle} onClick={() => router.push("/interview")}>
          🎤 Mock Interview
        </div>
      </div>
    </div>
  );
}