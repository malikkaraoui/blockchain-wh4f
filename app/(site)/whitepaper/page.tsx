// components/WhitepaperBlock.tsx
"use client";
import { useState } from "react";

export default function WhitepaperBlock() {
  const [lang, setLang] = useState<"EN" | "FR">("EN");
  const [fullscreen, setFullscreen] = useState(false);

  const pdfSrc =
    lang === "EN"
      ? "/whitepaper-v0.1-ENG-clean.pdf"
      : "/whitepaper-v0.1-FR-clean.pdf";

  const hashEN =
    "d7a0669934be416d15aefa3db8907a9a1b7e28da40cda48fa6a8c2c2d12ecd37";
  const hashFR =
    "0191851da040020028ea00b159136d9b0ae59e04e346e7337b79d6446c6fde66";

  return (
    <div className="prose prose-invert max-w-5xl mx-auto">
      <h2 className="text-emerald-400 mb-4">White Paper</h2>

      {/* Onglets langues */}
      <div className="flex gap-4 mb-6">
        <button
          onClick={() => setLang("EN")}
          className={`flex items-center gap-1 px-3 py-1 rounded ${
            lang === "EN"
              ? "bg-blue-600 text-white"
              : "bg-gray-700 text-gray-200"
          }`}
        >
          🇬🇧 English
        </button>
        <button
          onClick={() => setLang("FR")}
          className={`flex items-center gap-1 px-3 py-1 rounded ${
            lang === "FR"
              ? "bg-green-600 text-white"
              : "bg-gray-700 text-gray-200"
          }`}
        >
          🇫🇷 Français
        </button>
      </div>

      {/* Zone boutons PDF */}
      <div className="flex items-center gap-4 mb-2">
        <a
          href={pdfSrc}
          download
          className="inline-block bg-emerald-500 text-white px-4 py-2 rounded hover:bg-emerald-600"
        >
          {lang === "EN"
            ? "Télécharger le PDF (EN)"
            : "Télécharger le PDF (FR)"}
        </a>

        <button
          onClick={() => setFullscreen(!fullscreen)}
          className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800"
        >
          🔎 {fullscreen ? "Fermer le plein écran" : "Plein écran"}
        </button>
      </div>

      {/* SHA */}
      <p className="text-xs text-gray-400 mb-4">
        SHA-256 : {lang === "EN" ? hashEN : hashFR}
      </p>

      {/* Aperçu PDF */}
      <div
        className={`transition-all ${
          fullscreen
            ? "fixed inset-0 bg-black/90 z-50 flex flex-col"
            : "relative"
        }`}
      >
        {fullscreen && (
          <button
            onClick={() => setFullscreen(false)}
            className="self-end m-4 bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
          >
            ✖ Fermer
          </button>
        )}
        <iframe
          src={pdfSrc}
          className={`w-full border ${fullscreen ? "flex-1" : "h-[600px]"}`}
          title={`Whitepaper ${lang}`}
        />
      </div>
    </div>
  );
}
