const events = [
  { name: "NAREDCO 2025", place: "Delhi", people: "110+ Attendees", gradient: "from-red-700 to-neutral-900" },
  { name: "InvestoXpert Property Expo", place: "Noida", people: "500+ Members", gradient: "from-sky-700 to-neutral-900" },
  { name: "Asian Property Day 2024", place: "Noida", people: "500+ Members", gradient: "from-amber-700 to-neutral-900" },
  { name: "InvestoXpert Property Day", place: "Noida", people: "500+ Members", gradient: "from-blue-700 to-neutral-900" },
];

export default function PastEvents() {
  return (
    <section className="bg-white px-5 py-12 md:px-12 lg:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-6 lg:flex-row lg:items-center">
        <div className="lg:w-1/4">
          <p className="text-[10px] font-medium uppercase text-brand">Past Events</p>
          <h2 className="mt-1 text-xl font-medium">Meet, Learn &amp; Grow Together</h2>
          <p className="mt-2 text-xs text-neutral-500">
            We bring homebuyers, investors, and experts together through events
            that help you learn, connect, and make better property decisions.
          </p>
          <a href="#" className="mt-3 inline-block rounded bg-brand px-3 py-1.5 text-[11px] font-medium text-white">
            View All Events →
          </a>
        </div>

        <ul className="flex flex-1 gap-3 overflow-x-auto pb-2 [scrollbar-width:none]">
          {events.map((e) => (
            <li
              key={e.name}
              className={`relative h-44 w-44 shrink-0 rounded-lg bg-gradient-to-br p-3 text-white ${e.gradient}`}
            >
              <div className="absolute inset-x-3 bottom-3 text-[11px]">
                <p className="font-semibold">{e.name}</p>
                <p className="text-white/80">{e.place}</p>
                <p className="mt-1 text-white/80">👥 {e.people}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}