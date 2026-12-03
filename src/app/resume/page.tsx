"use client";

import React from "react";
import { FaDownload, FaLink } from "react-icons/fa";

export default function ResumePage() {
  const handleCopy = () => {
    navigator.clipboard.writeText(window.location.href);
    alert("Link halaman Resume berhasil disalin!");
  };

  return (
    <section className="max-w-4xl mx-auto px-5 py-12 pb-24 text-center">
      <div className="mb-8">
        <h1 className="text-2xl sm:text-3xl font-extrabold inline-block">
          📄{" "}
          <span className="border-b-4 border-yellow-400 pb-1">
            it&apos;s My Resume.
          </span>
        </h1>
      </div>

      {/* Tombol Download & Copy Link (Persis Referensi) */}
      <div className="flex justify-end gap-3 max-w-2xl mx-auto mb-4">
        <a
          href="/cv.pdf"
          download="CV-Tika-Wulandari.pdf"
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-yellow-400 text-slate-900 font-bold text-sm border-2 border-slate-900 shadow-[0_4px_0_#1e3a8a] hover:-translate-y-0.5 transition"
        >
          <FaDownload /> download
        </a>
        <button
          onClick={handleCopy}
          title="Salin Link"
          className="inline-flex items-center justify-center w-11 h-11 rounded-xl bg-white text-slate-900 border-2 border-slate-900 shadow-[0_4px_0_#1e3a8a] hover:-translate-y-0.5 transition"
        >
          <FaLink />
        </button>
      </div>

      {/* Pratinjau File public/cv.pdf */}
      <div className="max-w-2xl mx-auto bg-white rounded-xl border-2 border-slate-900 shadow-[0_6px_0_#1e3a8a] overflow-hidden">
        <iframe
          src="/cv.pdf"
          className="w-full h-[680px]"
          title="CV Tika Wulandari"
        />
      </div>
    </section>
  );
}