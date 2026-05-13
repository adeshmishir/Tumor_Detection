"use client";

import { useEffect, useState } from "react";
import { AlertTriangle } from "lucide-react";
import type { ImageFile, AnalysisResult } from "./TumorApp";

type Props = {
  images: ImageFile[];
  onDone: (result: AnalysisResult) => void;
};

const STEPS = [
  "Preprocessing image data",
  "Running MNET-V2 segmentation",
  "Quantifying pixel intensity",
  "Compiling screening report",
];

export default function AnalysisPage({ images, onDone }: Props) {
  const [stepIdx, setStepIdx] = useState(0);
  const [failed, setFailed] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!images.length) return;

    const stepDuration = 1000;
    const stepTimer = setInterval(() => {
      setStepIdx((prev) => {
        if (prev < STEPS.length - 1) return prev + 1;
        return prev;
      });
    }, stepDuration);

    const progressTimer = setInterval(() => {
      setProgress((prev) => {
        if (prev < 92) return prev + Math.random() * 4;
        return prev;
      });
    }, 200);

    const run = async () => {
      try {
        const formData = new FormData();
        formData.append("file", images[0].file);
        const res = await fetch("http://127.0.0.1:8000/predict", {
          method: "POST",
          body: formData,
        });
        if (!res.ok) throw new Error("Backend error");
        const data = await res.json();
        await new Promise((r) => setTimeout(r, 800));
        clearInterval(stepTimer);
        clearInterval(progressTimer);
        setProgress(100);
        onDone(data as AnalysisResult);
      } catch {
        clearInterval(stepTimer);
        clearInterval(progressTimer);
        setFailed(true);
      }
    };

    run();
    return () => {
      clearInterval(stepTimer);
      clearInterval(progressTimer);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div
      className="flex items-center justify-center min-h-[80vh] px-6"
      style={{ background: "hsl(var(--background))" }}
    >
      {failed ? (
        /* ── Error state ── */
        <div
          className="max-w-md w-full p-8 animate-fade-in"
          style={{
            border: "1px solid hsl(4, 72%, 44%, 0.25)",
            borderLeft: "3px solid hsl(var(--accent-red))",
            borderRadius: "5px",
            background: "hsl(4, 72%, 44%, 0.04)",
          }}
        >
          <div className="flex items-start gap-4">
            <AlertTriangle
              className="w-5 h-5 mt-0.5 shrink-0"
              style={{ color: "hsl(var(--accent-red))" }}
            />
            <div>
              <h2
                className="mb-2"
                style={{
                  fontFamily: "var(--font-dm-serif, Georgia, serif)",
                  fontSize: "1.25rem",
                  color: "hsl(var(--ink))",
                  fontWeight: 400,
                }}
              >
                Connection failed
              </h2>
              <p className="text-sm mb-4" style={{ color: "hsl(var(--ink-muted))", lineHeight: 1.65 }}>
                Couldn&apos;t reach the local inference server. Make sure the FastAPI
                backend is running on{" "}
                <code
                  className="mono-value"
                  style={{
                    background: "hsl(var(--paper-warm))",
                    padding: "1px 5px",
                    borderRadius: 3,
                    fontSize: "0.8125rem",
                  }}
                >
                  localhost:8000
                </code>{" "}
                and try again.
              </p>
              <p className="text-xs" style={{ color: "hsl(var(--ink-muted))", opacity: 0.7 }}>
                Run <code className="mono-value">python backend/main.py</code> from the project root.
              </p>
            </div>
          </div>
        </div>
      ) : (
        /* ── Processing state ── */
        <div className="max-w-sm w-full animate-fade-in">
          {/* Scan preview — show what's being analyzed */}
          {images.length > 0 && (
            <div className="mb-8 flex items-center gap-4">
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: 4,
                  overflow: "hidden",
                  border: "1px solid hsl(var(--border))",
                  flexShrink: 0,
                }}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={images[0].url}
                  alt="Scan being analyzed"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="field-label mb-1">Analyzing</p>
                <p className="text-sm font-medium" style={{ color: "hsl(var(--ink))" }}>
                  {images[0].file.name}
                </p>
                <p className="text-xs" style={{ color: "hsl(var(--ink-muted))" }}>
                  {(images[0].file.size / 1024).toFixed(0)} KB
                </p>
              </div>
            </div>
          )}

          {/* Current step */}
          <p
            className="text-sm font-medium mb-5"
            style={{ color: "hsl(var(--ink))" }}
          >
            {STEPS[stepIdx]}
            <span style={{ color: "hsl(var(--ink-muted))" }}>…</span>
          </p>

          {/* Progress track */}
          <div className="progress-track mb-3">
            <div
              className="progress-fill"
              style={{ width: `${progress}%` }}
            />
          </div>

          {/* Step dots — minimal, not icon grid */}
          <div className="flex items-center gap-1.5 mb-6">
            {STEPS.map((_, i) => (
              <div
                key={i}
                style={{
                  width: i < stepIdx ? 16 : 6,
                  height: 3,
                  borderRadius: 2,
                  background:
                    i < stepIdx
                      ? "hsl(var(--accent-blue))"
                      : i === stepIdx
                      ? "hsl(var(--ink-muted))"
                      : "hsl(var(--border))",
                  transition: "width 0.3s ease, background 0.3s ease",
                }}
              />
            ))}
            <span
              className="mono-value ml-auto"
              style={{ fontSize: "0.75rem", color: "hsl(var(--ink-muted))" }}
            >
              {Math.round(progress)}%
            </span>
          </div>

          <p className="text-xs" style={{ color: "hsl(var(--ink-muted))", opacity: 0.65 }}>
            Processing happens entirely on your machine — this may take a few
            seconds on CPU.
          </p>
        </div>
      )}
    </div>
  );
}
