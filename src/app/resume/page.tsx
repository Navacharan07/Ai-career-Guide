
"use client";


import { useState } from "react";


export default function ResumeAnalyzer() {
  const [file, setFile] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<any>(null);
  const [error, setError] = useState("");


  const uploadResume = async () => {
    if (!file) {
      setError("Please select a PDF resume.");
      return;
    }


    setLoading(true);
    setError("");
    setResult(null);


    try {
      const formData = new FormData();
      formData.append("file", file);


      const res = await fetch("/api/resume", {
        method: "POST",
        body: formData,
      });


      const text = await res.text();


      console.log("API Response:", text);


      let data;


      try {
        data = JSON.parse(text);
      } catch {
        throw new Error("Server returned invalid response.");
      }


      if (!res.ok) {
        throw new Error(
          data.error || "Resume analysis failed."
        );
      }


      setResult(data.result);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };


  return (
    <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-black text-white p-6">


      <h1 className="text-4xl font-bold text-center mb-8">
        📄 AI Resume Analyzer
      </h1>


      <div className="max-w-2xl mx-auto bg-white/10 border border-white/10 backdrop-blur-xl rounded-3xl p-8">


        <div className="mb-5">
          <input
            type="file"
            accept=".pdf"
            onChange={(e) => {
              setFile(e.target.files?.[0] || null);
              setError("");
            }}
            className="w-full"
          />
        </div>


        {file && (
          <div className="mb-4 text-green-400">
            Selected: {file.name}
          </div>
        )}


        <button
          onClick={uploadResume}
          disabled={loading}
          className="w-full py-3 rounded-xl bg-blue-600 hover:bg-blue-700 transition font-semibold"
        >
          {loading
            ? "Analyzing Resume..."
            : "Upload & Analyze"}
        </button>


        {error && (
          <div className="mt-5 bg-red-500/20 border border-red-500 p-4 rounded-xl text-red-300">
            ❌ {error}
          </div>
        )}
      </div>


      {loading && (
        <div className="text-center mt-6 text-gray-400">
          AI is analyzing your resume...
        </div>
      )}


      {result && (
        <div className="max-w-4xl mx-auto mt-8 grid gap-5">


          <div className="bg-green-500/20 border border-green-500 rounded-2xl p-6">
            <h2 className="text-xl font-bold mb-2">
              ATS Score
            </h2>


            <p className="text-5xl font-bold text-green-400">
              {result.atsScore}/100
            </p>
          </div>


          <div className="bg-white/10 rounded-2xl p-5">
            <h2 className="font-bold text-lg mb-2">
              Suggested Role
            </h2>


            <p>{result.suggestedRole}</p>
          </div>


          <div className="bg-white/10 rounded-2xl p-5">
            <h2 className="font-bold text-lg mb-3">
              Skills Found
            </h2>


            <div className="flex flex-wrap gap-2">
              {result.skills?.map(
                (skill: string, index: number) => (
                  <span
                    key={index}
                    className="bg-blue-600 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>


          <div className="bg-white/10 rounded-2xl p-5">
            <h2 className="font-bold text-lg mb-3">
              Missing Skills
            </h2>


            <div className="flex flex-wrap gap-2">
              {result.missingSkills?.map(
                (skill: string, index: number) => (
                  <span
                    key={index}
                    className="bg-red-600 px-3 py-1 rounded-full text-sm"
                  >
                    {skill}
                  </span>
                )
              )}
            </div>
          </div>


          <div className="bg-white/10 rounded-2xl p-5">
            <h2 className="font-bold text-lg mb-2">
              AI Summary
            </h2>


            <p className="leading-7">
              {result.summary}
            </p>
          </div>


        </div>
      )}
    </div>
  );
}  