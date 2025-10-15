"use client";
import { useState, useEffect } from "react";

export default function Page() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    setIsMobile(window.innerWidth < 768);
  }, []);

  const pdfUrl = "/WhitePaperForFreedomENG.pdf";
  const previewPages = [
    "/pdf-page1.png",
    "/pdf-page2.png",
    "/pdf-page3.png",
    "/pdf-page4.png",
    "/pdf-page5.png",
  ];

  return (
    <div className="w-screen h-screen flex flex-col">
      <header
        className="w-full bg-[#111827] text-gray-100
                   px-4 py-3 text-base sm:text-lg font-semibold
                   flex items-center justify-between shadow-md z-10"
      >
        <span>White Paper For Freedom</span>

        <a
          href={pdfUrl}
          download
          className="bg-emerald-500 hover:bg-emerald-600
                     text-white text-xs sm:text-sm font-medium
                     px-3 py-2 rounded shadow transition-colors"
        >
          ⬇ Download
        </a>
      </header>

      <div className="flex-1 bg-black overflow-y-auto">
        {isMobile ? (
          <div className="flex flex-col items-center py-4 space-y-4">
            {previewPages.map((src, i) => (
              <a key={i} href={pdfUrl} target="_blank" rel="noopener noreferrer">
                <img
                  src={src}
                  alt={`Page ${i + 1}`}
                  className="w-[95vw] max-w-[600px] rounded shadow-md border border-gray-700"
                />
              </a>
            ))}
          </div>
        ) : (
          <div className="flex justify-center items-center h-full">
            <embed
              src={`${pdfUrl}#toolbar=0&navpanes=0&scrollbar=0`}
              type="application/pdf"
              className="pdf-viewer"
            />
          </div>
        )}
      </div>
    </div>
  );
}
