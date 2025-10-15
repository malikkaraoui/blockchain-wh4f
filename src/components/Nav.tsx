"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import React, { useState, useEffect } from "react";


export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 bg-[#0a0a0a]/80 backdrop-blur border-b border-gray-800">
      <nav className="mx-auto max-w-6xl px-4 py-3 flex items-center justify-between">
        <Link
          href="/#top"
          className="text-gray-100 font-semibold hover:text-emerald-400 transition-colors"
          onClick={(e) => {
            if (pathname === "/") {
              e.preventDefault();
              document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
            }
          }}
        >
          White Paper For Freedom
        </Link>
      </nav>
    </header>
  );
}
