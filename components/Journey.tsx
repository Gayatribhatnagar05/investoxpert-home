const steps = [
  { n: "01", title: "Select Property", sub: "Find Your Perfect Match", desc: "Browse verified properties and choose the one that fits your needs and budget.", icon: "🔍" },
  { n: "02", title: "Meet Our Expert", sub: "Guidance Every Step Of The Way", desc: "Get expert advice to help you make the right decision with confidence.", icon: "👤" },
  { n: "03", title: "Visit Property", sub: "See It For Yourself", desc: "Schedule a visit and experience the property firsthand before making your choice.", icon: "📍" },
  { n: "04", title: "Loan Assistance", sub: "Easy Financing Options", desc: "We help you find the right home loan with guidance throughout the process.", icon: "₹" },
  { n: "05", title: "Book Your Home", sub: "Make It Yours", desc: "Complete the paperwork with our support and book your new home.", icon: "🤝" },
  { n: "06", title: "Customer Support", sub: "We’re Here for You", desc: "Even after your purchase, we’re here to help with any questions or assistance you need.", icon: "🎧" },
];

export default function Journey() {
  return (
    <section className="bg-white px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto max-w-[1000px]">
        <div className="rounded-lg bg-gradient-to-r from-neutral-950 via-neutral-900 to-neutral-700 p-8 text-white md:p-12">
          <p className="text-[10px] uppercase tracking-wide text-brand">
            Our Investment Journey
          </p>
          <h2 className="mt-2 text-2xl font-medium md:text-3xl">
            Buy Your Dream Home with Confidence
          </h2>
          <p className="mt-2 max-w-sm text-xs text-white/70">
            Finding the right home doesn’t have to be complicated. Our team
            guides you from property search to home ownership.
          </p>
        </div>

        <p className="mt-10 text-center text-[11px] uppercase tracking-wide">
          Our commitment. Your growth.
        </p>
        <p className="mx-auto mt-2 max-w-md text-center text-xs text-neutral-600">
          Our experts guide you through every stage with clear advice, honest
          support, and complete transparency.
        </p>

        <ol className="mt-10 grid gap-8 md:grid-cols-2">
          {steps.map((s) => (
            <li key={s.n} className="flex flex-col gap-3">
              <div className="h-40 rounded-lg bg-gradient-to-br from-neutral-600 to-neutral-900" />
              <div className="flex items-start gap-4">
                <span className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-pink-100 text-xl text-brand">
                  {s.icon}
                </span>
                <div>
                  <p className="text-lg">
                    <span className="mr-2 text-neutral-400">{s.n}</span>
                    {s.title}
                  </p>
                  <p className="mt-1 text-[11px] font-semibold">{s.sub}</p>
                  <p className="mt-1 text-[11px] text-neutral-500">{s.desc}</p>
                </div>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}