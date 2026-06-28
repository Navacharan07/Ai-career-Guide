"use client";

import { useState } from "react";

export default function RoadmapPage() {
  const [input, setInput] = useState("");
  const [roadmap, setRoadmap] = useState("");
  const [loading, setLoading] = useState(false);

  const generateRoadmap = async () => {
    if (!input.trim()) return;

    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: `Create step by step career roadmap for: ${input}`,
          mode: "roadmap",
        }),
      });

      const data = await res.json();
      setRoadmap(data.reply);
    } finally {
      setLoading(false);
    }
  };

  // ✅ ENTER KEY SUPPORT
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    generateRoadmap();
  };

  return (
    <div className="min-h-screen p-6 text-white bg-black">

      <h1 className="text-xl font-bold mb-4">
        🗺 Career Roadmap
      </h1>

      {/* FORM WRAPPER = ENTER ENABLED */}
      <form onSubmit={handleSubmit}>
        <input
          className="p-3 w-full bg-white/10 rounded-xl"
          placeholder="Enter your goal (e.g. AI Engineer)"
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />

        <button
          type="submit"
          className="mt-3 bg-green-600 px-4 py-2 rounded-xl"
        >
          {loading ? "Generating..." : "Generate Roadmap"}
        </button>
      </form>

      <div className="mt-6 whitespace-pre-wrap">
        {roadmap}
      </div>
    </div>
  );
}