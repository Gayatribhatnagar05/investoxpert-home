"use client";

import { useState } from "react";

const tabs = ["Buy", "Rent", "AI"] as const;
type Tab = (typeof tabs)[number];

export default function SearchBox() {
  const [tab, setTab] = useState<Tab>("Buy");
  const [type, setType] = useState("Residential");
  const [query, setQuery] = useState("");

  return (
    <div className="mt-10 w-full max-w-[700px]">
      <div className="flex w-fit overflow-hidden rounded-t-md text-sm">
        {tabs.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => setTab(t)}
            className={`px-6 py-2.5 font-medium text-white transition ${
              tab === t ? "bg-neutral-500" : "bg-black/50"
            }`}
          >
            {t === "AI" ? "AI ✨" : t}
          </button>
        ))}
      </div>

      <form
        onSubmit={(e) => e.preventDefault()}
        className="flex flex-col gap-4 rounded-b-md rounded-tr-md bg-white p-4 text-black md:flex-row md:items-center md:p-5"
      >
        <div className="md:w-40">
          <label htmlFor="type" className="block text-xs text-neutral-500">
            Type
          </label>
          <select
            id="type"
            value={type}
            onChange={(e) => setType(e.target.value)}
            className="w-full bg-transparent text-sm font-medium outline-none"
          >
            <option>Residential</option>
            <option>Commercial</option>
            <option>Plots</option>
          </select>
        </div>

        <div className="flex-1 md:border-l md:border-neutral-200 md:pl-5">
          <label htmlFor="where" className="block text-xs text-neutral-500">
            Where
          </label>
          <div className="flex items-center gap-2">
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              className="text-neutral-500"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              id="where"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={
                tab === "AI"
                  ? "Ask AI: 3BHK under 1 Cr in Noida"
                  : "Search locality/landmark"
              }
              className="w-full bg-transparent text-sm outline-none placeholder:text-neutral-400"
            />
          </div>
        </div>

        <button
          type="submit"
          className="rounded-md bg-brand px-6 py-3 text-sm font-medium text-white"
        >
          Browse Properties
        </button>
      </form>
    </div>
  );
}