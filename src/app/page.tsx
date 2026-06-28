"use client";

import { useRouter } from "next/navigation";

export default function HomePage() {
  const router = useRouter();

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg,#0f172a,#111827,#1f2937)",
        color: "white",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      {/* TITLE */}
      <h1 style={{ fontSize: "32px", marginBottom: "30px" }}>
        🚀 AI Career Guide
      </h1>

      {/* BUTTONS */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "20px",
        }}
      >
        <div style={card} onClick={() => router.push("/login")}>
          🔐 Login
        </div>

        <div style={card} onClick={() => router.push("/register")}>
          📝 Register
        </div>
      </div>
    </div>
  );
}

const card: React.CSSProperties = {
  width: "160px",
  height: "110px",
  display: "flex",
  justifyContent: "center",
  alignItems: "center",
  borderRadius: "12px",
  background: "rgba(255,255,255,0.08)",
  border: "1px solid rgba(255,255,255,0.2)",
  cursor: "pointer",
  fontWeight: "bold",
};