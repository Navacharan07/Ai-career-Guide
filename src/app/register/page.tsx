 "use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function RegisterPage() {
  const router = useRouter();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (e?: any) => {
    if (e) e.preventDefault();

    // ✅ FIXED VALIDATION
    if (
      !username.trim() ||
      !email.trim() ||
      !password.trim()
    ) {
      setMessage("⚠️ All fields required");
      return;
    }

    setLoading(true);
    setMessage("");

    try {
      const res = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          username: username.trim(),
          email: email.trim(),
          password: password.trim(),
        }),
      });

      const data = await res.json();

      if (res.ok) {
        setMessage("✅ Registered Successfully");

        setTimeout(() => {
          router.push("/login");
        }, 1000);
      } else {
        setMessage(data.error || "Registration Failed");
      }
    } catch (error) {
      setMessage("❌ Server Error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={{ marginBottom: "20px" }}>📝 Register</h1>

        {/* FORM (ENTER KEY WORKS) */}
        <form onSubmit={handleRegister}>
          <input
            style={styles.input}
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />

          <input
            style={styles.input}
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            style={styles.input}
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <button
            style={styles.button}
            type="submit"
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </form>

        <p style={{ marginTop: "10px", color: "white" }}>
          {message}
        </p>
      </div>
    </div>
  );
}

/* 🎨 DASHBOARD STYLE UI */
const styles = {
  container: {
    minHeight: "100vh",
    backgroundColor: "#111827",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    color: "white",
  },
  card: {
    backgroundColor: "#1f2937",
    padding: "30px",
    borderRadius: "12px",
    width: "380px",
    border: "1px solid #374151",
    textAlign: "center",
    boxShadow: "0 0 20px rgba(0,0,0,0.4)",
  },
  input: {
    width: "100%",
    padding: "12px",
    margin: "10px 0",
    borderRadius: "8px",
    border: "1px solid #374151",
    backgroundColor: "#111827",
    color: "white",
    outline: "none",
  },
  button: {
    width: "100%",
    padding: "12px",
    backgroundColor: "#10b981",
    color: "white",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    marginTop: "10px",
    fontWeight: "bold",
  },
};