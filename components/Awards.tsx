const awards = [
  {
    tag: "Award",
    title: "Excellent Iconic Real Estate Consultancy",
    desc: "Awarded at ET Now Business Conclave & Awards",
    source: "Economic Times",
    gradient: "from-red-800 to-neutral-900",
  },
  {
    tag: "Award",
    title: "Excellence in Real Estate Consultancy (2025)",
    desc: "Awarded at ET Leadership Excellence Awards (North)",
    source: "Media Coverage",
    gradient: "from-neutral-500 to-neutral-800",
  },
  {
    tag: "Award",
    title: "Emerging Proptech Brand of the Year",
    desc: "Awarded at ET Young Industry Leaders Awards 2025",
    source: "Economic Times",
    gradient: "from-indigo-800 to-neutral-900",
  },
  {
    tag: "Media Coverage",
    title: "Excellence in Real Estate Advisory Services (2024)",
    desc: "Awarded in Times Realty & Infrastructure Conclave",
    source: "Times Property",
    gradient: "from-amber-700 to-neutral-900",
  },
];

export default function Awards() {
  return (
    <section className="bg-[#eef3f6] px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-medium uppercase text-brand">
          Award &amp; Recognition
        </p>
        <h2 className="mt-1 text-xl font-medium md:text-2xl">
          A Decade of Trust. A Legacy of Excellence.
        </h2>
        <p className="mt-1 max-w-md text-xs text-neutral-500">
          Our achievements are a reflection of the trust of our clients, the
          strength of our partnerships, and our commitment to raising industry
          standards.
        </p>

        <ul className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-2">
          {awards.map((a) => (
            <li
              key={a.title}
              className="flex gap-4 rounded-lg bg-white p-3 shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
            >
              <div
                className={`min-h-28 w-28 shrink-0 rounded bg-gradient-to-br sm:w-36 ${a.gradient}`}
              />
              <div className="flex flex-col">
                <span className="w-fit rounded bg-brand px-2 py-0.5 text-[10px] font-medium text-white">
                  {a.tag}
                </span>
                <h3 className="mt-2 text-sm font-medium leading-snug">
                  {a.title}
                </h3>
                <p className="mt-1 text-[11px] text-neutral-500">{a.desc}</p>
                <div className="mt-auto flex items-center justify-between pt-3 text-[11px]">
                  <a href="#" className="text-neutral-500 hover:text-brand">
                    Read more...
                  </a>
                  <span className="font-medium">{a.source}</span>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <a
          href="#"
          className="mt-6 block rounded-md bg-brand py-3 text-center text-sm font-medium text-white"
        >
          Click here To View All
        </a>
      </div>
    </section>
  );
}