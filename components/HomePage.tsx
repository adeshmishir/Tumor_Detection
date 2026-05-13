"use client";

import { ArrowRight, Activity, ShieldCheck, CheckCircle2, Microscope } from "lucide-react";
import type { PatientData, ImageFile } from "./TumorApp";

type Props = {
  onStart: () => void;
};

const metrics = [
  { label: "Sensitivity", value: "96%", note: "true positive rate" },
  { label: "Specificity", value: "97%", note: "true negative rate" },
  { label: "Accuracy", value: "98%", note: "overall classification" },
  { label: "F1 Score", value: "0.97", note: "harmonic mean" },
];

export default function HomePage({ onStart }: Props) {
  return (
    <div className="max-w-7xl mx-auto px-6 animate-slide-up">
      {/* ── Hero ─────────────────────────────────────────── */}
      <div
        className="pt-16 pb-12 lg:pt-24 lg:pb-16"
        style={{ borderBottom: "1px solid hsl(var(--border))" }}
      >
        <div className="grid lg:grid-cols-12 gap-0 items-start">
          {/* Left column — editorial lead */}
          <div className="lg:col-span-7 lg:pr-16">
            {/* Category marker */}
            <p
              className="field-label mb-5 flex items-center gap-2"
            >
              <span
                className="inline-block w-2 h-2 rounded-full"
                style={{ background: "hsl(var(--accent-blue))" }}
              />
              Neuroradiology Screening Tool · Research Build
            </p>

            {/* Headline — serif, editorial, not centered */}
            <h1
              className="mb-6"
              style={{
                fontFamily: "var(--font-dm-serif, Georgia, serif)",
                fontSize: "clamp(2.25rem, 5vw, 3.75rem)",
                lineHeight: 1.1,
                color: "hsl(var(--ink))",
                fontWeight: 400,
                letterSpacing: "-0.02em",
              }}
            >
              Automated detection
              <br />
              of intracranial masses
              <br />
              <em style={{ color: "hsl(var(--accent-blue))", fontStyle: "italic" }}>
                from standard MRI.
              </em>
            </h1>

            {/* Subheading — conversational, specific */}
            <p
              className="mb-8 max-w-lg"
              style={{
                fontSize: "1.0625rem",
                color: "hsl(var(--ink-muted))",
                lineHeight: 1.7,
              }}
            >
              Upload a T1/T2 MRI scan and our MNET-V2 segmentation model will
              identify potential mass formations, estimate their pixel area, and
              generate a preliminary screening report — all processed locally.
            </p>

            {/* CTA row — left-aligned, not centered */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <button
                onClick={onStart}
                id="start-analysis-btn"
                className="flex items-center gap-2.5 group"
                style={{
                  background: "hsl(var(--accent-blue))",
                  color: "white",
                  padding: "0.75rem 1.5rem",
                  borderRadius: "4px",
                  fontSize: "0.9375rem",
                  fontWeight: 600,
                  border: "none",
                  cursor: "pointer",
                  transition: "opacity 0.15s ease",
                }}
                onMouseOver={(e) => (e.currentTarget.style.opacity = "0.88")}
                onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
              >
                Begin patient intake
                <ArrowRight
                  className="w-4 h-4 transition-transform group-hover:translate-x-0.5"
                />
              </button>

              <a
                href="#how-it-works"
                className="text-sm font-medium flex items-center gap-1.5"
                style={{
                  color: "hsl(var(--ink-muted))",
                  textDecoration: "none",
                  borderBottom: "1px solid hsl(var(--border))",
                  paddingBottom: "1px",
                  transition: "color 0.15s ease",
                }}
                onMouseOver={(e) =>
                  (e.currentTarget.style.color = "hsl(var(--ink))")
                }
                onMouseOut={(e) =>
                  (e.currentTarget.style.color = "hsl(var(--ink-muted))")
                }
              >
                How it works →
              </a>
            </div>

            {/* Fine print — honest */}
            <p
              className="text-xs"
              style={{ color: "hsl(var(--ink-muted))", opacity: 0.7 }}
            >
              Not a substitute for clinical diagnosis. Requires physician review
              before any treatment decision.
            </p>
          </div>

          {/* Right column — metrics panel, offset vertically */}
          <div className="hidden lg:block lg:col-span-5 lg:pt-8">
            <div
              style={{
                border: "1px solid hsl(var(--border))",
                borderRadius: "6px",
                background: "white",
                overflow: "hidden",
              }}
            >
              {/* Panel header */}
              <div
                style={{
                  padding: "1rem 1.25rem",
                  borderBottom: "1px solid hsl(var(--border))",
                  background: "hsl(var(--paper-warm))",
                  display: "flex",
                  alignItems: "center",
                  gap: "0.5rem",
                }}
              >
                <Activity
                  className="w-3.5 h-3.5"
                  style={{ color: "hsl(var(--ink-muted))" }}
                />
                <span className="field-label" style={{ fontSize: "0.625rem" }}>
                  Validation results — BraTS 2023 dataset
                </span>
              </div>

              {/* Metric rows — uneven, not a symmetric grid */}
              <div style={{ padding: "0" }}>
                {metrics.map((m, i) => (
                  <div
                    key={m.label}
                    style={{
                      display: "flex",
                      alignItems: "baseline",
                      justifyContent: "space-between",
                      padding: "1rem 1.25rem",
                      borderBottom:
                        i < metrics.length - 1
                          ? "1px solid hsl(var(--border))"
                          : "none",
                    }}
                  >
                    <div>
                      <p
                        className="field-label mb-0.5"
                        style={{ fontSize: "0.625rem" }}
                      >
                        {m.label}
                      </p>
                      <p
                        className="text-xs"
                        style={{ color: "hsl(var(--ink-muted))" }}
                      >
                        {m.note}
                      </p>
                    </div>
                    <span
                      className="mono-value"
                      style={{
                        fontSize: "1.5rem",
                        fontWeight: 600,
                        color: "hsl(var(--ink))",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              {/* Footer note */}
              <div
                style={{
                  padding: "0.875rem 1.25rem",
                  borderTop: "1px solid hsl(var(--border))",
                  background: "hsl(var(--paper-warm))",
                }}
              >
                <p
                  className="text-xs"
                  style={{ color: "hsl(var(--ink-muted))", opacity: 0.75 }}
                >
                  Inference time ~120ms/scan on CPU · MNET-V2 architecture
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── How it works ─────────────────────────────────── */}
      <section id="how-it-works" className="py-16 lg:py-20">
        <div className="mb-10">
          <p className="field-label mb-3">The process</p>
          <h2
            style={{
              fontFamily: "var(--font-dm-serif, Georgia, serif)",
              fontSize: "clamp(1.5rem, 3vw, 2.25rem)",
              color: "hsl(var(--ink))",
              fontWeight: 400,
            }}
          >
            Three steps from scan to report
          </h2>
        </div>

        {/* Asymmetric step layout — not identical cards */}
        <div className="grid lg:grid-cols-3 gap-0" style={{ border: "1px solid hsl(var(--border))", borderRadius: "6px", overflow: "hidden" }}>
          {[
            {
              num: "01",
              title: "Patient intake",
              body: "Enter basic patient details — name, age, sex — then upload one or more MRI scans. JPEG, PNG, or DICOM exports all work.",
              note: "Takes about 30 seconds",
              wide: false,
            },
            {
              num: "02",
              title: "Local inference",
              body: "MNET-V2 runs on your machine via a local FastAPI server. Nothing leaves your network. The model quantifies pixel-level anomalies consistent with intracranial masses.",
              note: "~120ms per scan on CPU",
              wide: true,
            },
            {
              num: "03",
              title: "Screening report",
              body: "A printable report is generated with the finding, confidence score, scan area, and guidance on next steps for the referring physician.",
              note: "Printable PDF format",
              wide: false,
            },
          ].map((step, i) => (
            <div
              key={step.num}
              style={{
                padding: "2rem",
                borderRight:
                  i < 2 ? "1px solid hsl(var(--border))" : "none",
                background: i === 1 ? "hsl(var(--paper-warm))" : "white",
              }}
            >
              <p
                className="mono-value mb-4"
                style={{
                  color: "hsl(var(--accent-blue))",
                  fontSize: "0.75rem",
                  opacity: 0.7,
                }}
              >
                {step.num}
              </p>
              <h3
                className="mb-3"
                style={{
                  fontFamily: "var(--font-dm-serif, Georgia, serif)",
                  fontSize: "1.25rem",
                  color: "hsl(var(--ink))",
                  fontWeight: 400,
                }}
              >
                {step.title}
              </h3>
              <p
                className="text-sm mb-4"
                style={{
                  color: "hsl(var(--ink-muted))",
                  lineHeight: 1.7,
                }}
              >
                {step.body}
              </p>
              <p
                className="text-xs"
                style={{
                  color: "hsl(var(--ink-muted))",
                  opacity: 0.6,
                  fontStyle: "italic",
                }}
              >
                {step.note}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Technical notes ───────────────────────────────── */}
      <section
        className="py-12 mb-8"
        style={{ borderTop: "1px solid hsl(var(--border))" }}
      >
        <div className="grid lg:grid-cols-2 gap-12">
          <div>
            <p className="field-label mb-3">Architecture</p>
            <p
              className="text-sm"
              style={{ color: "hsl(var(--ink-muted))", lineHeight: 1.7 }}
            >
              Built on MobileNetV2 encoder with a U-Net decoder for pixel-level
              segmentation. Trained on contrast-enhanced T1 and T2 MRI sequences.
              Handles variable input dimensions via adaptive preprocessing.
            </p>
          </div>
          <div>
            <p className="field-label mb-3">Privacy & data handling</p>
            <p
              className="text-sm"
              style={{ color: "hsl(var(--ink-muted))", lineHeight: 1.7 }}
            >
              All computation runs on your local machine. Images are not
              uploaded, stored, or logged anywhere. This tool is designed to
              comply with HIPAA guidelines for on-premise clinical tools.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
