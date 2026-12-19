"use client";
import { useState, useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { nav } from "./data";

export function Navigation({ children }) {
  const path = usePathname();
  const [open, set] = useState(false);
  const toggle = useRef(null);
  useEffect(() => {
    const footer = document.querySelector("footer");
    const observer = new IntersectionObserver(([entry]) =>
      document.body.classList.toggle("end", entry.isIntersecting),
    );
    observer.observe(footer);
    return () => observer.disconnect();
  }, []);
  return (
    <div
      className="navigation"
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) set(false);
      }}
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          set(false);
          toggle.current.focus();
        }
      }}
    >
      <button
        ref={toggle}
        className="toggle"
        aria-expanded={open}
        aria-controls="links"
        aria-label={open ? "Menüyü kapat" : "Menüyü aç"}
        onClick={() => set(!open)}
      >
        <svg width="24" height="24" stroke="currentColor" strokeWidth="1.8">
          <path d={open ? "M4 4L20 20M4 20L20 4" : "M2 5H22M2 12H22M2 19H22"} />
        </svg>
      </button>
      <nav id="links" aria-label="Ana menü" onClick={() => set(false)}>
        {Object.entries(nav).map(([href, text]) => (
          <Link
            key={href}
            href={href}
            aria-current={
              path === href
                ? "page"
                : href !== "/" && path.startsWith(href + "/")
                  ? "location"
                  : undefined
            }
          >
            {text}
          </Link>
        ))}
        {children}
      </nav>
    </div>
  );
}
export function Filter({ categories, children }) {
  const [selected, set] = useState("Tümü");
  return (
    <>
      <div className="flex flex-wrap gap-2 mb-10">
        {["Tümü", ...new Set(categories)].map((c) => (
          <button
            className="pill"
            key={c}
            aria-pressed={selected === c}
            onClick={() => set(c)}
          >
            {c}
          </button>
        ))}
      </div>
      <div className="cards">
        {children.filter(
          (_, i) => selected === "Tümü" || selected === categories[i],
        )}
      </div>
    </>
  );
}
