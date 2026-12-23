const others = [
  { name: "Vikram Mehta", place: "Mumbai" },
  { name: "Rahul Sharma", place: "Gurgaon" },
  { name: "Rajeev Mehta", place: "Pune" },
];

export default function Testimonials() {
  return (
    <section className="bg-[#0b1311] px-5 py-12 text-white md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto grid max-w-[1240px] gap-8 lg:grid-cols-[1fr_2fr_1fr] lg:items-center">
        <div>
          <p className="text-xs uppercase tracking-wide">Video Testimonials</p>
          <h2 className="mt-1 text-2xl font-medium">Their Stories Say It Best</h2>
          <p className="mt-2 text-xs text-white/70">
            Hear from the families and investors who trusted us with one of
            life’s most important decisions.
          </p>
          <button type="button" className="mt-4 flex items-center gap-2 text-xs">
            <span className="grid h-7 w-7 place-items-center rounded-full bg-white/20">▶</span>
            Watch All Stories
          </button>
        </div>

        <div className="overflow-hidden rounded-lg border border-white/20">
          <div className="relative grid h-52 place-items-center bg-gradient-to-br from-amber-800 to-neutral-900 md:h-64">
            <span className="grid h-14 w-14 place-items-center rounded-full bg-black/50 text-xl">▶</span>
          </div>
          <div className="bg-black/60 p-3 text-[11px]">
            <p>
              “Buying a home seemed difficult at first, but the InvestoXpert
              team made everything easy to understand. They guided us at every
              step and helped us make the right decision without any pressure.”
            </p>
            <p className="mt-1 font-semibold">— Rahul &amp; Nisha Malhotra, Homebuyers, Noida</p>
          </div>
        </div>

        <ul className="space-y-3">
          {others.map((o) => (
            <li key={o.name} className="flex items-center gap-3 rounded border border-white/15 p-2">
              <div className="grid h-12 w-16 place-items-center rounded bg-gradient-to-br from-neutral-600 to-neutral-800 text-xs">▶</div>
              <div className="text-xs">
                <p className="font-semibold">{o.name}</p>
                <p className="text-white/70">
                  InvestoXpert in <span className="text-brand">{o.place}</span>
                </p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}