"use client";

import { useState } from "react";
import { Brain } from "lucide-react";
import HomePage from "./HomePage";
import PatientForm from "./PatientForm";
import AnalysisPage from "./AnalysisPage";
import ResultsPage from "./ResultsPage";

export type PatientData = {
  name: string;
  age: string;
  gender: string;
};

export type ImageFile = {
  url: string;
  file: File;
};

export type AnalysisResult = {
  prediction: "YES" | "NO";
  confidence: number;
  pixel_count: number;
  segmentation_mask?: string;
};

type Page = "home" | "form" | "analysis" | "results";

export default function TumorApp() {
  const [page, setPage] = useState<Page>("home");
  const [patientData, setPatientData] = useState<PatientData | null>(null);
  const [images, setImages] = useState<ImageFile[]>([]);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const handleFormSubmit = (data: PatientData, imgs: ImageFile[]) => {
    setPatientData(data);
    setImages(imgs);
    setPage("analysis");
  };

  const handleAnalysisDone = (res: AnalysisResult) => {
    setResult(res);
    setPage("results");
  };

  const handleReset = () => {
    setPage("home");
    setPatientData(null);
    setImages([]);
    setResult(null);
  };

  return (
    <div className="min-h-screen flex flex-col" style={{ background: "hsl(var(--background))" }}>
      {/* ── Header ── */}
      <header
        className="sticky top-0 z-50"
        style={{
          borderBottom: "1px solid hsl(var(--border))",
          background: "hsl(var(--background))",
        }}
      >
        <div
          className="max-w-7xl mx-auto px-6 py-3.5 flex items-center justify-between"
        >
          {/* Logo */}
          <button
            onClick={handleReset}
            className="flex items-center gap-3 group"
            style={{ color: "hsl(var(--ink))" }}
          >
            <div
              className="flex items-center justify-center w-8 h-8 rounded"
              style={{ background: "hsl(var(--accent-blue))", color: "white" }}
            >
              <Brain className="w-4 h-4" />
            </div>
            <span
              className="font-bold text-base tracking-tight"
              style={{ fontFamily: "var(--font-dm-sans, sans-serif)" }}
            >
              NeuroScan
            </span>
            <span
              className="hidden sm:block text-xs px-2 py-0.5 rounded"
              style={{
                background: "hsl(var(--paper-warm))",
                color: "hsl(var(--ink-muted))",
                fontSize: "0.6875rem",
                letterSpacing: "0.04em",
              }}
            >
              v2.1 · Research Build
            </span>
          </button>

          {/* Right side */}
          <div className="hidden sm:flex items-center gap-5">
            <div className="flex items-center gap-2">
              <span
                className="status-dot"
                style={{ color: "hsl(var(--accent-green))", width: 7, height: 7, display: "inline-block", borderRadius: "50%", background: "hsl(var(--accent-green))" }}
              />
              <span
                className="text-xs font-medium"
                style={{ color: "hsl(var(--ink-muted))" }}
              >
                Inference engine ready
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* ── Main content ── */}
      <main className="flex-1">
        {page === "home" && <HomePage onStart={() => setPage("form")} />}
        {page === "form" && (
          <PatientForm onSubmit={handleFormSubmit} onBack={() => setPage("home")} />
        )}
        {page === "analysis" && (
          <AnalysisPage images={images} onDone={handleAnalysisDone} />
        )}
        {page === "results" && patientData && result && (
          <ResultsPage
            patientData={patientData}
            images={images}
            result={result}
            onReset={handleReset}
          />
        )}
      </main>

      {/* ── Footer ── */}
      <footer
        style={{
          borderTop: "1px solid hsl(var(--border))",
          background: "hsl(var(--paper-warm))",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 py-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
          <p
            className="text-xs"
            style={{ color: "hsl(var(--ink-muted))" }}
          >
            © {new Date().getFullYear()} NeuroScan Imaging Laboratory.{" "}
            <span style={{ color: "hsl(var(--border))" }}>·</span>{" "}
            For authorized clinical and research personnel only.
          </p>
          <p
            className="text-xs"
            style={{ color: "hsl(var(--ink-muted))", opacity: 0.6 }}
          >
            MNET-V2 · Local TensorFlow · Not for diagnostic use without physician review
          </p>
        </div>
      </footer>
    </div>
  );
}
