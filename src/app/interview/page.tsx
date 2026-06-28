 "use client";

import { useEffect, useState } from "react";

export default function InterviewPage() {
  const [role, setRole] = useState("");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [loading, setLoading] = useState(false);

  const startInterview = async () => {
    if (!role.trim()) return;

    setLoading(true);

    const res = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: role,
      }),
    });

    const data = await res.json();

    setQuestion(data.reply);
    setAnswer("");
    setLoading(false);
  };

  const submitAnswer = async () => {
    if (!answer.trim()) return;

    setLoading(true);

    const res = await fetch("/api/interview", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        message: answer,
      }),
    });

    const data = await res.json();

    setQuestion(data.reply);
    setAnswer("");
    setLoading(false);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();

        if (!question) {
          startInterview();
        } else {
          submitAnswer();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [role, answer, question]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">

      <h1 className="text-2xl font-bold mb-6 text-center">
        🎤 AI Mock Interview Pro
      </h1>

      {!question && (
        <div className="max-w-xl mx-auto">

          <input
            className="w-full p-3 bg-white/10 rounded-xl outline-none"
            placeholder="Enter role (e.g. React Developer)"
            value={role}
            onChange={(e) => setRole(e.target.value)}
          />

          <button
            onClick={startInterview}
            className="mt-3 w-full bg-purple-600 hover:bg-purple-700 transition p-3 rounded-xl font-bold"
          >
            Submit Answer
          </button>

        </div>
      )}

      {question && (
        <div className="max-w-2xl mx-auto">

          <div className="bg-white/10 border border-purple-500 rounded-xl p-5 mb-6 backdrop-blur-md">
            <h2 className="text-purple-400 font-bold mb-2">
              Interviewer:
            </h2>

            <p className="whitespace-pre-wrap leading-relaxed">
              {question}
            </p>
          </div>

          <textarea
            className="w-full p-3 bg-white/10 rounded-xl h-40 outline-none border border-white/20"
            placeholder="Type your answer here..."
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
          />

          <button
            onClick={submitAnswer}
            className="mt-3 w-full bg-green-600 hover:bg-green-700 transition p-3 rounded-xl font-bold"
          >
            Submit Answer
          </button>

        </div>
      )}

    </div>
  );
}