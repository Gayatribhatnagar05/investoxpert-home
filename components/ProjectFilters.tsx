"use client";

import { useState } from "react";

const filters = [
  "Newest",
  "Highest ROI",
  "Luxury",
  "Ready To Move",
  "Under construction",
];

export default function ProjectFilters() {
  const [active, setActive] = useState("Newest");

  return (
    <div className="flex flex-wrap items-center gap-2">
      {filters.map((f) => (
        <button
          key={f}
          type="button"
          onClick={() => setActive(f)}
          className={`rounded border px-3 py-1.5 text-[11px] font-medium transition ${
            active === f
              ? "border-brand bg-brand text-white"
              : "border-neutral-300 bg-white text-neutral-800 hover:border-neutral-500"
          }`}
        >
          {f}
        </button>
      ))}
      <a
        href="#"
        className="ml-1 text-[11px] font-medium text-brand hover:underline"
      >
        View All Projects →
      </a>
    </div>
  );
}