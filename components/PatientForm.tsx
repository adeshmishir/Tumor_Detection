"use client";

import { useState, useRef } from "react";
import {
  UploadCloud,
  X,
  AlertCircle,
  ChevronLeft,
} from "lucide-react";
import type { PatientData, ImageFile } from "./TumorApp";

type Props = {
  onSubmit: (data: PatientData, images: ImageFile[]) => void;
  onBack: () => void;
};

export default function PatientForm({ onSubmit, onBack }: Props) {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("Male");
  const [images, setImages] = useState<ImageFile[]>([]);
  const [error, setError] = useState("");
  const [dragOver, setDragOver] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImgs = files.map((f) => ({ url: URL.createObjectURL(f), file: f }));
    setImages((prev) => [...prev, ...newImgs]);
    setError("");
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragOver(false);
    const files = Array.from(e.dataTransfer.files);
    const newImgs = files.map((f) => ({ url: URL.createObjectURL(f), file: f }));
    setImages((prev) => [...prev, ...newImgs]);
    setError("");
  };

  const removeImage = (i: number) => {
    setImages((prev) => prev.filter((_, idx) => idx !== i));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (images.length === 0) {
      setError("You need to upload at least one MRI scan before we can run the analysis.");
      return;
    }
    onSubmit({ name, age, gender }, images);
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 animate-slide-up">
      {/* Back link */}
      <button
        onClick={onBack}
        className="flex items-center gap-1.5 mb-10 text-sm group"
        style={{ color: "hsl(var(--ink-muted))", background: "none", border: "none", cursor: "pointer" }}
        onMouseOver={(e) => (e.currentTarget.style.color = "hsl(var(--ink))")}
        onMouseOut={(e) => (e.currentTarget.style.color = "hsl(var(--ink-muted))")}
      >
        <ChevronLeft className="w-4 h-4 transition-transform group-hover:-translate-x-0.5" />
        Back to overview
      </button>

      {/* Page heading */}
      <div className="mb-10" style={{ borderBottom: "1px solid hsl(var(--border))", paddingBottom: "1.5rem" }}>
        <p className="field-label mb-2">Step 1 of 2</p>
        <h1
          style={{
            fontFamily: "var(--font-dm-serif, Georgia, serif)",
            fontSize: "clamp(1.75rem, 3.5vw, 2.5rem)",
            color: "hsl(var(--ink))",
            fontWeight: 400,
            lineHeight: 1.2,
          }}
        >
          Patient intake &amp; scan upload
        </h1>
        <p className="mt-2 text-sm" style={{ color: "hsl(var(--ink-muted))" }}>
          Fill in the patient details and upload the relevant MRI scans. Only the first scan will be analyzed if multiple are uploaded.
        </p>
      </div>

      {/* Two-column form layout — intentionally uneven */}
      <div className="grid lg:grid-cols-12 gap-10">

        {/* Main form — wider */}
        <div className="lg:col-span-7">
          <form onSubmit={handleSubmit}>
            {/* Patient identity */}
            <fieldset className="mb-8" style={{ border: "none", padding: 0, margin: 0 }}>
              <legend className="field-label mb-5" style={{ float: "left", width: "100%" }}>
                Patient information
              </legend>

              <div className="grid sm:grid-cols-3 gap-5 mt-6">
                {/* Name — takes more space */}
                <div className="sm:col-span-2">
                  <label htmlFor="patient-name" className="field-label block mb-1.5">
                    Full name
                  </label>
                  <input
                    id="patient-name"
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    className="form-input"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>

                {/* Age — narrow */}
                <div>
                  <label htmlFor="patient-age" className="field-label block mb-1.5">
                    Age (years)
                  </label>
                  <input
                    id="patient-age"
                    type="number"
                    required
                    min="1"
                    max="120"
                    placeholder="—"
                    className="form-input"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                  />
                </div>
              </div>

              {/* Gender — separate row, different width */}
              <div className="mt-5 max-w-xs">
                <label htmlFor="patient-gender" className="field-label block mb-1.5">
                  Biological sex
                </label>
                <select
                  id="patient-gender"
                  value={gender}
                  onChange={(e) => setGender(e.target.value)}
                  className="form-input"
                  style={{ cursor: "pointer" }}
                >
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other / not specified</option>
                </select>
              </div>
            </fieldset>

            {/* Divider */}
            <hr className="section-rule" />

            {/* Scan upload */}
            <div className="mb-8">
              <label className="field-label block mb-3">MRI scan upload</label>

              <div
                id="mri-drop-zone"
                className="drop-zone"
                onClick={() => fileRef.current?.click()}
                onDrop={handleDrop}
                onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
                onDragLeave={() => setDragOver(false)}
                style={{
                  borderColor: dragOver ? "hsl(var(--accent-blue))" : undefined,
                  background: dragOver ? "hsl(218, 68%, 28%, 0.04)" : undefined,
                }}
              >
                <div className="mb-3">
                  <UploadCloud
                    className="w-6 h-6 mx-auto"
                    style={{ color: "hsl(var(--ink-muted))", opacity: 0.6 }}
                  />
                </div>
                <p className="text-sm font-medium mb-1" style={{ color: "hsl(var(--ink))" }}>
                  Drop scans here, or click to browse
                </p>
                <p className="text-xs" style={{ color: "hsl(var(--ink-muted))" }}>
                  JPEG, PNG, or DICOM exports · Axial T1/T2 preferred
                </p>
                <input
                  ref={fileRef}
                  type="file"
                  multiple
                  hidden
                  accept="image/*"
                  onChange={handleFiles}
                />
              </div>

              {/* Uploaded previews */}
              {images.length > 0 && (
                <div className="mt-4">
                  <p className="field-label mb-3" style={{ fontSize: "0.625rem" }}>
                    {images.length} scan{images.length !== 1 ? "s" : ""} queued
                  </p>
                  <div className="flex flex-wrap gap-3">
                    {images.map((img, idx) => (
                      <div
                        key={idx}
                        className="relative group"
                        style={{
                          width: 72,
                          height: 72,
                          borderRadius: 4,
                          overflow: "hidden",
                          border: "1px solid hsl(var(--border))",
                        }}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={img.url}
                          alt={`MRI scan ${idx + 1}`}
                          className="w-full h-full object-cover"
                        />
                        {idx === 0 && (
                          <div
                            style={{
                              position: "absolute",
                              bottom: 0,
                              left: 0,
                              right: 0,
                              background: "hsl(var(--accent-blue))",
                              color: "white",
                              fontSize: "0.5rem",
                              textAlign: "center",
                              padding: "2px 0",
                              fontWeight: 700,
                              letterSpacing: "0.05em",
                              textTransform: "uppercase",
                            }}
                          >
                            Primary
                          </div>
                        )}
                        <button
                          type="button"
                          onClick={(e) => { e.stopPropagation(); removeImage(idx); }}
                          style={{
                            position: "absolute",
                            top: 3,
                            right: 3,
                            background: "white",
                            border: "1px solid hsl(var(--border))",
                            borderRadius: "50%",
                            width: 18,
                            height: 18,
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "center",
                            cursor: "pointer",
                            opacity: 0,
                            transition: "opacity 0.15s ease",
                          }}
                          className="group-hover:!opacity-100"
                        >
                          <X className="w-2.5 h-2.5" style={{ color: "hsl(var(--accent-red))" }} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Error */}
            {error && (
              <div
                className="flex items-start gap-2.5 mb-6 text-sm p-3 rounded"
                style={{
                  background: "hsl(4, 72%, 44%, 0.06)",
                  border: "1px solid hsl(4, 72%, 44%, 0.2)",
                  color: "hsl(var(--accent-red))",
                }}
              >
                <AlertCircle className="w-4 h-4 mt-0.5 shrink-0" />
                {error}
              </div>
            )}

            {/* Submit */}
            <button
              id="submit-intake-btn"
              type="submit"
              className="w-full sm:w-auto flex items-center justify-center gap-2"
              style={{
                background: "hsl(var(--ink))",
                color: "white",
                padding: "0.8125rem 2rem",
                borderRadius: "4px",
                fontSize: "0.9375rem",
                fontWeight: 600,
                border: "none",
                cursor: "pointer",
                transition: "opacity 0.15s ease",
              }}
              onMouseOver={(e) => (e.currentTarget.style.opacity = "0.85")}
              onMouseOut={(e) => (e.currentTarget.style.opacity = "1")}
            >
              Run analysis
            </button>
          </form>
        </div>

        {/* Side notes — narrower, not a symmetrical twin panel */}
        <div className="lg:col-span-5">
          <div style={{ position: "sticky", top: "5rem" }}>
            {/* Protocol note */}
            <div
              className="mb-6 p-5"
              style={{
                background: "hsl(var(--paper-warm))",
                border: "1px solid hsl(var(--border))",
                borderRadius: "5px",
                borderLeft: "3px solid hsl(var(--accent-blue))",
              }}
            >
              <p className="field-label mb-2">For best results</p>
              <ul
                className="text-sm space-y-2"
                style={{ color: "hsl(var(--ink-muted))", lineHeight: 1.65 }}
              >
                <li>Use axial-view scans with strong T1 or T2 contrast</li>
                <li>Gadolinium-enhanced scans improve mass delineation</li>
                <li>Minimum ~200×200px; higher resolution helps the segmentation</li>
                <li>One scan per analysis session — the model uses the first uploaded file</li>
              </ul>
            </div>

            {/* System status — minimal */}
            <div
              className="p-5"
              style={{
                border: "1px solid hsl(var(--border))",
                borderRadius: "5px",
                background: "white",
              }}
            >
              <p className="field-label mb-4">System status</p>
              <div className="space-y-3">
                {[
                  { label: "Model", value: "MNET-V2.1" },
                  { label: "Backend", value: "FastAPI · port 8000" },
                  { label: "Connectivity", value: "Local only", ok: true },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-center justify-between text-xs"
                  >
                    <span style={{ color: "hsl(var(--ink-muted))" }}>{row.label}</span>
                    <span
                      className="font-medium mono-value"
                      style={{
                        color: row.ok ? "hsl(var(--accent-green))" : "hsl(var(--ink))",
                        fontSize: "0.75rem",
                      }}
                    >
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
