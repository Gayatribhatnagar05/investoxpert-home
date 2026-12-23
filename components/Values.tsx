const values = [
  { icon: "🛡", title: "Integrity", desc: "We believe every relationship begins with trust. That’s why transparency guides every recommendation we make." },
  { icon: "📋", title: "Accountability", desc: "We take responsibility for outcomes, approaching every challenge with initiative and a solutions-first mindset." },
  { icon: "🤝", title: "Client Commitment", desc: "Our clients always come first. We listen carefully, understand their needs, and act with their best interests in mind." },
  { icon: "🏆", title: "Excellence", desc: "We continuously raise our standards and strive for exceptional execution in everything we do." },
];

export default function Values() {
  return (
    <section className="bg-white px-5 pb-12 md:px-12 lg:px-[100px] lg:pb-16">
      <div className="mx-auto max-w-[1000px]">
        <div className="grid gap-6 lg:grid-cols-2 lg:items-center">
          <div>
            <h2 className="text-3xl font-medium">What We Stand For</h2>
            <div className="mt-2 h-0.5 w-8 bg-neutral-400" />
            <p className="mt-3 max-w-xs text-xs text-neutral-500">
              Guiding every interaction, every relationship, every outcome.
            </p>
          </div>
          <div className="h-56 rounded-lg bg-gradient-to-br from-emerald-700 to-neutral-900" />
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-px overflow-hidden rounded-lg bg-neutral-200 shadow-[0_2px_12px_rgba(0,0,0,0.12)] sm:grid-cols-2 lg:grid-cols-4">
          {values.map((v) => (
            <li key={v.title} className="bg-white p-5 text-center">
              <div className="text-2xl">{v.icon}</div>
              <h3 className="mt-2 text-[11px] font-semibold uppercase">
                {v.title}
              </h3>
              <p className="mt-2 text-[11px] leading-relaxed text-neutral-500">
                {v.desc}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}