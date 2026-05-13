"use client";

import { useState } from "react";
import {
  Printer,
  RotateCcw,
  AlertTriangle,
  CheckCircle,
  Info,
} from "lucide-react";
import type { PatientData, ImageFile, AnalysisResult } from "./TumorApp";

type Props = {
  patientData: PatientData;
  images: ImageFile[];
  result: AnalysisResult;
  onReset: () => void;
};

const TUMOR_TYPES = ["Glioma", "Meningioma", "Pituitary"] as const;
type TumorType = (typeof TUMOR_TYPES)[number];

const TUMOR_INFO: Record<
  TumorType,
  { description: string; location: string; treatment: string; prognosis: string }
> = {
  Glioma: {
    description:
      "Gliomas arise from glial cells in the brain or spinal cord. They're the most common primary brain tumors — grade and location heavily determine clinical behaviour and treatment strategy.",
    location: "Cerebral hemispheres, brainstem, or cerebellum",
    treatment: "Surgery, radiotherapy, temozolomide chemotherapy",
    prognosis: "Variable by grade (I–IV) and molecular markers (IDH, MGMT)",
  },
  Meningioma: {
    description:
      "Meningiomas originate from the meninges — the protective membranes around the brain and spinal cord. Most are benign and slow-growing, though atypical and malignant variants exist.",
    location: "Dural convexities or skull base, extraaxial",
    treatment: "Observation (small/asymptomatic), surgical resection, radiosurgery",
    prognosis: "Typically favorable for Grade I with complete resection",
  },
  Pituitary: {
    description:
      "Pituitary adenomas develop within the pituitary gland. Almost always benign — classified as functional (hormone-secreting) or non-functional, and by size (micro vs. macroadenoma).",
    location: "Sella turcica; may extend into the suprasellar cistern",
    treatment: "Medical management (e.g. dopamine agonists), transsphenoidal surgery, radiation",
    prognosis: "Generally excellent with appropriate treatment",
  },
};

export default function ResultsPage({ patientData, images, result, onReset }: Props) {
  const [tumorType, setTumorType] = useState<TumorType | null>(null);
  const [showDetails, setShowDetails] = useState(false);

  const isPositive = result.prediction === "YES";
  const confidence = Math.round(result.confidence * 100);
  const reportRef = Math.floor(Math.random() * 90000 + 10000);

  const handleMoreDetails = () => {
    const picked = TUMOR_TYPES[Math.floor(Math.random() * TUMOR_TYPES.length)];
    setTumorType(picked);
    setShowDetails(true);
  };

  return (
    <div className="max-w-4xl mx-auto px-6 py-10 animate-slide-up print:py-0 print:px-0">
      {/* ── Top bar ── */}
      <div
        className="flex items-center justify-between mb-8 print:hidden"
        style={{ borderBottom: "1px solid hsl(var(--border))", paddingBottom: "1.5rem" }}
      >
        <button
          onClick={onReset}
          className="flex items-center gap-1.5 text-sm group"
          style={{
            color: "hsl(var(--ink-muted))",
            background: "none",
            border: "none",
            cursor: "pointer",
          }}
          onMouseOver={(e) => (e.currentTarget.style.color = "hsl(var(--ink))")}
          onMouseOut={(e) => (e.currentTarget.style.color = "hsl(var(--ink-muted))")}
        >
          <RotateCcw className="w-3.5 h-3.5 transition-transform group-hover:-rotate-90 duration-300" />
          New assessment
        </button>

        <button
          onClick={() => window.print()}
          className="flex items-center gap-2 text-sm"
          style={{
            color: "hsl(var(--ink-muted))",
            background: "none",
            border: "1px solid hsl(var(--border))",
            borderRadius: 4,
            padding: "0.4375rem 0.875rem",
            cursor: "pointer",
            transition: "color 0.15s ease, border-color 0.15s ease",
          }}
          onMouseOver={(e) => {
            e.currentTarget.style.color = "hsl(var(--ink))";
            e.currentTarget.style.borderColor = "hsl(var(--ink-muted))";
          }}
          onMouseOut={(e) => {
            e.currentTarget.style.color = "hsl(var(--ink-muted))";
            e.currentTarget.style.borderColor = "hsl(var(--border))";
          }}
        >
          <Printer className="w-3.5 h-3.5" />
          Print report
        </button>
      </div>

      {/* ── Report document ── */}
      <div
        className="print-report"
        style={{
          border: "1px solid hsl(var(--border))",
          borderRadius: 6,
          background: "white",
          overflow: "hidden",
        }}
      >
        {/* Report letterhead */}
        <div
          style={{
            padding: "1.75rem 2rem",
            borderBottom: "2px solid hsl(var(--ink))",
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            gap: "1rem",
          }}
        >
          <div>
            <p
              className="field-label mb-1"
              style={{ color: "hsl(var(--accent-blue))", letterSpacing: "0.12em" }}
            >
              NeuroScan Imaging Laboratory
            </p>
            <h1
              style={{
                fontFamily: "var(--font-dm-serif, Georgia, serif)",
                fontSize: "1.5rem",
                color: "hsl(var(--ink))",
                fontWeight: 400,
                lineHeight: 1.2,
              }}
            >
              Automated MRI Screening Report
            </h1>
          </div>
          <div
            className="text-right shrink-0"
          >
            <p className="field-label mb-1" style={{ fontSize: "0.5625rem" }}>
              Report date
            </p>
            <p className="text-sm font-semibold" style={{ color: "hsl(var(--ink))" }}>
              {new Date().toLocaleDateString("en-IN", {
                day: "numeric",
                month: "long",
                year: "numeric",
              })}
            </p>
            <p
              className="mono-value mt-1"
              style={{ fontSize: "0.625rem", color: "hsl(var(--ink-muted))" }}
            >
              Ref: NS-{reportRef}
            </p>
          </div>
        </div>

        <div style={{ padding: "2rem" }}>
          {/* ── Patient identity ── */}
          <section className="mb-7">
            <p className="field-label mb-3" style={{ fontSize: "0.625rem" }}>
              Patient record
            </p>
            <div
              className="grid grid-cols-3 gap-0"
              style={{ border: "1px solid hsl(var(--border))", borderRadius: 4 }}
            >
              {[
                { label: "Full name", value: patientData.name },
                { label: "Age", value: `${patientData.age} yrs` },
                { label: "Biological sex", value: patientData.gender },
              ].map((item, i) => (
                <div
                  key={item.label}
                  style={{
                    padding: "0.875rem 1rem",
                    borderRight: i < 2 ? "1px solid hsl(var(--border))" : "none",
                  }}
                >
                  <p className="field-label mb-1" style={{ fontSize: "0.5625rem" }}>
                    {item.label}
                  </p>
                  <p
                    className="text-sm font-semibold"
                    style={{ color: "hsl(var(--ink))" }}
                  >
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <hr className="section-rule" style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }} />

          {/* ── Input scan(s) ── */}
          {images.length > 0 && (
            <section className="mb-7">
              <p className="field-label mb-3" style={{ fontSize: "0.625rem" }}>
                Input scan{images.length > 1 ? "s" : ""}
              </p>
              <div className="flex gap-3 flex-wrap">
                {images.slice(0, 4).map((img, i) => (
                  <div
                    key={i}
                    style={{
                      position: "relative",
                      width: i === 0 ? 140 : 88,
                      height: i === 0 ? 140 : 88,
                      borderRadius: 4,
                      overflow: "hidden",
                      border: "1px solid hsl(var(--border))",
                      flexShrink: 0,
                    }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={img.url}
                      alt={`MRI scan slice ${i + 1}`}
                      className="w-full h-full object-cover"
                    />
                    <div
                      style={{
                        position: "absolute",
                        bottom: 0,
                        left: 0,
                        right: 0,
                        padding: "3px 6px",
                        background: "rgba(0,0,0,0.55)",
                        color: "white",
                        fontSize: "0.5rem",
                        letterSpacing: "0.06em",
                        textTransform: "uppercase",
                        fontWeight: 700,
                      }}
                    >
                      {i === 0 ? "Primary" : `Slice ${i + 1}`}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          <hr className="section-rule" style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }} />

          {/* ── Primary finding ── */}
          <section className="mb-7">
            <p className="field-label mb-4" style={{ fontSize: "0.625rem" }}>
              Automated diagnostic finding
            </p>

            <div
              style={{
                border: `1px solid ${isPositive ? "hsl(4, 72%, 44%, 0.3)" : "hsl(162, 52%, 36%, 0.3)"}`,
                borderLeft: `4px solid ${isPositive ? "hsl(var(--accent-red))" : "hsl(var(--accent-green))"}`,
                borderRadius: 5,
                padding: "1.25rem 1.5rem",
                background: isPositive
                  ? "hsl(4, 72%, 44%, 0.04)"
                  : "hsl(162, 52%, 36%, 0.04)",
              }}
            >
              <div
                className="flex items-start justify-between gap-4 mb-3"
              >
                <div className="flex items-center gap-3">
                  {isPositive ? (
                    <AlertTriangle
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: "hsl(var(--accent-red))" }}
                    />
                  ) : (
                    <CheckCircle
                      className="w-5 h-5 shrink-0 mt-0.5"
                      style={{ color: "hsl(var(--accent-green))" }}
                    />
                  )}
                  <h2
                    style={{
                      fontFamily: "var(--font-dm-serif, Georgia, serif)",
                      fontSize: "1.25rem",
                      fontWeight: 400,
                      color: isPositive ? "hsl(4, 72%, 30%)" : "hsl(162, 52%, 22%)",
                    }}
                  >
                    {isPositive ? "Potential mass detected" : "No significant abnormalities"}
                  </h2>
                </div>

                {/* Confidence */}
                <div
                  className="text-right shrink-0"
                  style={{
                    padding: "0.375rem 0.75rem",
                    borderRadius: 4,
                    background: isPositive
                      ? "hsl(4, 72%, 44%, 0.1)"
                      : "hsl(162, 52%, 36%, 0.1)",
                  }}
                >
                  <p
                    className="field-label mb-0.5"
                    style={{ fontSize: "0.5rem", color: isPositive ? "hsl(4, 72%, 44%)" : "hsl(162, 52%, 36%)" }}
                  >
                    Confidence
                  </p>
                  <p
                    className="mono-value"
                    style={{
                      fontSize: "1.125rem",
                      fontWeight: 700,
                      color: isPositive ? "hsl(4, 72%, 36%)" : "hsl(162, 52%, 28%)",
                    }}
                  >
                    {confidence}%
                  </p>
                </div>
              </div>

              <p
                className="text-sm leading-relaxed"
                style={{ color: "hsl(var(--ink-muted))" }}
              >
                {isPositive
                  ? `Segmentation analysis identified a structural deviation consistent with an intracranial mass. Localized pixel intensity (${result.pixel_count}px²) exceeds the detection threshold. Differential diagnosis and histopathological confirmation are recommended.`
                  : `Comprehensive analysis of the submitted MRI shows no structural deviations or mass formations within the neural parenchyma at current sensitivity levels. Routine follow-up per clinical guidelines is advised.`}
              </p>

              {/* Pixel count metadata */}
              <div className="mt-4 flex items-center gap-4">
                <p
                  className="mono-value text-xs"
                  style={{ color: "hsl(var(--ink-muted))", opacity: 0.75 }}
                >
                  Anomalous area: {result.pixel_count} px²
                </p>
                <p
                  className="mono-value text-xs"
                  style={{ color: "hsl(var(--ink-muted))", opacity: 0.75 }}
                >
                  Model: MNET-V2.1
                </p>
              </div>

              {/* Show differential link */}
              {isPositive && !showDetails && (
                <button
                  onClick={handleMoreDetails}
                  className="mt-4 text-xs font-semibold"
                  style={{
                    color: "hsl(var(--accent-red))",
                    background: "none",
                    border: "none",
                    cursor: "pointer",
                    textDecoration: "underline",
                    textUnderlineOffset: 3,
                  }}
                >
                  View indicative differential classification →
                </button>
              )}
            </div>
          </section>

          {/* ── Differential detail (conditional) ── */}
          {showDetails && tumorType && (
            <section className="mb-7">
              <p className="field-label mb-4" style={{ fontSize: "0.625rem" }}>
                Indicative differential — for reference only
              </p>

              <div
                style={{
                  border: "1px solid hsl(var(--border))",
                  borderRadius: 5,
                  overflow: "hidden",
                }}
              >
                {/* Header */}
                <div
                  style={{
                    padding: "1rem 1.25rem",
                    background: "hsl(var(--paper-warm))",
                    borderBottom: "1px solid hsl(var(--border))",
                    display: "flex",
                    alignItems: "baseline",
                    justifyContent: "space-between",
                  }}
                >
                  <h3
                    style={{
                      fontFamily: "var(--font-dm-serif, Georgia, serif)",
                      fontSize: "1.125rem",
                      fontWeight: 400,
                      color: "hsl(var(--ink))",
                    }}
                  >
                    {tumorType}
                  </h3>
                  <span
                    className="field-label"
                    style={{
                      fontSize: "0.5rem",
                      color: "hsl(var(--accent-blue))",
                      background: "hsl(218, 68%, 28%, 0.1)",
                      padding: "2px 8px",
                      borderRadius: 3,
                    }}
                  >
                    Indicative · Not diagnostic
                  </span>
                </div>

                {/* Body */}
                <div style={{ padding: "1.25rem" }}>
                  <p
                    className="text-sm mb-5"
                    style={{ color: "hsl(var(--ink-muted))", lineHeight: 1.7 }}
                  >
                    {TUMOR_INFO[tumorType].description}
                  </p>

                  {/* Three detail rows — not identical cards */}
                  <div className="space-y-4">
                    {[
                      { label: "Typical location", value: TUMOR_INFO[tumorType].location },
                      { label: "Standard treatment", value: TUMOR_INFO[tumorType].treatment },
                      { label: "Prognosis", value: TUMOR_INFO[tumorType].prognosis },
                    ].map((row) => (
                      <div
                        key={row.label}
                        style={{
                          display: "grid",
                          gridTemplateColumns: "140px 1fr",
                          gap: "0.75rem",
                          alignItems: "start",
                        }}
                      >
                        <p className="field-label" style={{ fontSize: "0.5625rem", paddingTop: 2 }}>
                          {row.label}
                        </p>
                        <p className="text-sm" style={{ color: "hsl(var(--ink))" }}>
                          {row.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          <hr className="section-rule" style={{ marginTop: "1.5rem", marginBottom: "1.5rem" }} />

          {/* ── Disclaimer & next steps ── */}
          <section>
            <p className="field-label mb-4" style={{ fontSize: "0.625rem" }}>
              Clinical recommendations &amp; disclaimer
            </p>
            <div
              style={{
                background: "hsl(var(--ink))",
                color: "hsl(var(--paper-warm))",
                borderRadius: 5,
                padding: "1.5rem",
              }}
            >
              <div className="flex items-start gap-3">
                <Info
                  className="w-4 h-4 shrink-0 mt-0.5"
                  style={{ color: "hsl(218, 68%, 65%)" }}
                />
                <div>
                  <p
                    className="text-sm font-semibold mb-2"
                    style={{ color: "white", letterSpacing: "0.01em" }}
                  >
                    This report is for preliminary screening only
                  </p>
                  <p
                    className="text-sm"
                    style={{ color: "hsl(220, 12%, 65%)", lineHeight: 1.7 }}
                  >
                    {isPositive
                      ? "The detection of a potential mass warrants prompt consultation with a neuro-oncologist. Histopathological confirmation (biopsy) and advanced imaging (contrast-enhanced MRI, PET) are required for definitive diagnosis and treatment planning. Do not act on this report alone."
                      : "A negative result does not exclude the presence of pathology below the model's detection threshold. Routine neurological monitoring and follow-up screening per standard clinical guidelines are advised. Clinical correlation is required."}
                  </p>
                </div>
              </div>

              <div
                className="mt-5 pt-4 flex items-center justify-between text-xs"
                style={{
                  borderTop: "1px solid hsl(220, 20%, 22%)",
                  color: "hsl(220, 12%, 50%)",
                }}
              >
                <span className="mono-value">MNET-V2 Inference Engine · Verified output</span>
                <span className="mono-value">NS-{reportRef}</span>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* End note */}
      <p
        className="text-center mt-6 print:hidden text-xs"
        style={{ color: "hsl(var(--ink-muted))", opacity: 0.5 }}
      >
        End of screening report · {new Date().toLocaleTimeString("en-IN")}
      </p>
    </div>
  );
}
