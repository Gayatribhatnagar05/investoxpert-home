"use client";

import { useRef } from "react";

const articles = [
  {
    title: "Regional Plan 2041: A New Era for NCR",
    source: "Featured by United News of India",
    gradient: "from-yellow-500 to-neutral-900",
  },
  {
    title: "What Really Determines Real Estate Returns Today",
    source: "Featured in Outlook",
    gradient: "from-slate-600 to-neutral-950",
  },
  {
    title: "Jewar Airport Inaugurated | Property Prices Along Yamuna Expressway Surge Up To 500%",
    source: "Featured in the media",
    gradient: "from-sky-700 to-neutral-900",
  },
  {
    title: "North Chennai’s New Momentum",
    source: "Featured in Times Property",
    gradient: "from-rose-700 to-neutral-950",
  },
];

export default function MarketInsights() {
  const trackRef = useRef<HTMLUListElement>(null);

  const scroll = (dir: 1 | -1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * el.clientWidth, behavior: "smooth" });
  };

  return (
    <section className="bg-white px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-medium uppercase text-brand">
          Market Intelligence
        </p>
        <h2 className="mt-1 text-xl font-medium md:text-2xl">
          Insights That Move Markets
        </h2>
        <p className="mt-1 max-w-md text-xs text-neutral-500">
          Stay ahead with expert perspective, industry developments, and market
          analysis shaping the future of real estate.
        </p>

        <div className="relative mt-8">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scroll(-1)}
            className="absolute -left-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-md"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scroll(1)}
            className="absolute -right-3 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-brand text-white shadow-md"
          >
            →
          </button>

          <ul
            ref={trackRef}
            className="grid auto-cols-[100%] grid-flow-col grid-rows-2 gap-5 overflow-x-auto scroll-smooth px-1 py-2 [scrollbar-width:none] snap-x snap-mandatory lg:auto-cols-[calc(50%-10px)]"
          >
            {articles.map((a) => (
              <li
                key={a.title}
                className="flex snap-start gap-4 rounded-lg bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
              >
                <div
                  className={`min-h-28 w-28 shrink-0 rounded bg-gradient-to-br sm:w-40 ${a.gradient}`}
                />
                <div className="flex flex-col">
                  <span className="w-fit rounded bg-brand px-2 py-0.5 text-[10px] font-medium text-white">
                    Market Insights
                  </span>
                  <h3 className="mt-2 text-sm font-medium leading-snug">
                    {a.title}
                  </h3>
                  <p className="mt-1 text-[11px] text-neutral-500">
                    {a.source}
                  </p>
                  <a
                    href="#"
                    className="mt-auto pt-3 text-[11px] text-neutral-500 hover:text-brand"
                  >
                    Read more...
                  </a>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}