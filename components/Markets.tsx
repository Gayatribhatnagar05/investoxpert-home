const cities = [
  { name: "Gurgaon", price: "₹16,500", gradient: "from-slate-500 to-slate-800" },
  { name: "Noida", price: "₹6,250", gradient: "from-zinc-600 to-zinc-900" },
  { name: "Pune", price: "₹9,200", gradient: "from-stone-500 to-stone-800" },
  { name: "Mumbai", price: "₹27,000", gradient: "from-sky-600 to-slate-900" },
  { name: "Bangalore", price: "₹11,000", gradient: "from-emerald-600 to-emerald-900" },
];

export default function Markets() {
  return (
    <section className="bg-white px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-medium text-brand">Explore Market</p>

        <div className="mt-1 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-xl font-medium md:text-2xl">
            Fastest Growing Real Estate Markets in India
          </h2>
          <p className="max-w-xs text-xs text-neutral-400">
            Explore high potential cities driving India’s real estate growth
            and investment returns.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {cities.map((c) => (
            <li
              key={c.name}
              className="overflow-hidden rounded-lg bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
            >
              <div className={`h-28 bg-gradient-to-br ${c.gradient}`} />
              <div className="p-3">
                <h3 className="text-sm font-medium">{c.name}</h3>
                <p className="mt-1 text-[11px] text-neutral-500">
                  Avg Price{" "}
                  <span className="font-medium text-neutral-800">
                    {c.price}/ sq. ft.
                  </span>
                </p>
                <a
                  href="#"
                  className="mt-3 flex items-center justify-between rounded border border-neutral-300 px-3 py-1.5 text-[11px] text-neutral-600 hover:border-neutral-500"
                >
                  Explore {c.name} <span>→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}