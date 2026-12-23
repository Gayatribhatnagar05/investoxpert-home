const reasons = [
  {
    icon: "✓",
    title: "Verified Network",
    desc: "We only partner with trusted, Grade A developers, so you can choose from reliable residential and commercial projects.",
    color: "bg-pink-100 text-pink-600",
  },
  {
    icon: "₹",
    title: "Strategic Advisory",
    desc: "We give personalized guidance for your goals so that you can identify opportunities that align with your investment plans.",
    color: "bg-green-100 text-green-600",
  },
  {
    icon: "↗",
    title: "Research-Led Insights",
    desc: "Our recommendations are backed by market research, data analysis, and local expertise to support smarter investment guidance.",
    color: "bg-sky-100 text-sky-600",
  },
  {
    icon: "♥",
    title: "End-to-End Assistance",
    desc: "From property selection to post-sales support, we stay with you throughout your investment journey.",
    color: "bg-amber-100 text-amber-600",
  },
];

export default function WhyInvestoXpert() {
  return (
    <section className="bg-[#f4f2f0] px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-8 lg:flex-row lg:items-center">
        <div className="lg:w-1/4">
          <p className="text-[10px] font-medium uppercase text-brand">
            Why InvestoXpert
          </p>
          <h2 className="mt-1 text-xl font-medium">
            Why Thousands Trust InvestoXpert
          </h2>
          <p className="mt-2 text-xs text-neutral-500">
            Backed by market expertise, trusted partnerships, and a
            client-first approach, we help investors make informed real estate
            decisions with confidence.
          </p>
          <a href="#" className="mt-3 inline-block text-xs font-medium">
            Know more about us <span className="text-brand">→</span>
          </a>
        </div>

        <ul className="grid flex-1 grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((r) => (
            <li
              key={r.title}
              className="rounded-lg bg-white p-4 shadow-[0_2px_12px_rgba(0,0,0,0.1)]"
            >
              <div
                className={`grid h-9 w-9 place-items-center rounded-full text-sm font-semibold ${r.color}`}
              >
                {r.icon}
              </div>
              <h3 className="mt-3 text-xs font-semibold">{r.title}</h3>
              <p className="mt-2 text-[11px] leading-relaxed text-neutral-500">
                {r.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}