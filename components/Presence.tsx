const offices = [
  { city: "Noida HQ", badge: "Head Office", address: "C-67, 2nd Floor, Sector 63, Noida, Uttar Pradesh 201301", gradient: "from-teal-700 to-neutral-900" },
  { city: "Gurgaon", badge: "Experience Centre", address: "Sector 49, Gurugram, Haryana 122018", gradient: "from-slate-600 to-neutral-900" },
  { city: "Dubai", badge: "Experience Centre", address: "Business Bay, Dubai, UAE", gradient: "from-sky-600 to-neutral-900" },
  { city: "Mumbai (Thane West)", badge: "Experience Centre", address: "Thane West, Mumbai, Maharashtra 400601", gradient: "from-blue-700 to-neutral-900" },
  { city: "Pune", badge: "Head Office", address: "Baner, Pune, Maharashtra 411045", gradient: "from-emerald-700 to-neutral-900" },
  { city: "Bangalore", badge: "Head Office", address: "MG Road, Bengaluru, Karnataka 560001", gradient: "from-amber-700 to-neutral-900" },
  { city: "Hyderabad", badge: "Head Office", address: "Gachibowli, Hyderabad, Telangana 500032", gradient: "from-stone-600 to-neutral-900" },
  { city: "Kolkata", badge: "Head Office", address: "Salt Lake, Kolkata, West Bengal 700091", gradient: "from-indigo-700 to-neutral-900" },
];

const stats = [
  { value: "8", label: "Experience Centres", sub: "Across India’s key markets" },
  { value: "200+", label: "Investment Advisors", sub: "Certified real estate experts" },
  { value: "5,000+", label: "Client Meetings", sub: "Successful consultations" },
  { value: "Pan India Presence", label: "Strong footprint, Local expertise,", sub: "National reach." },
];

export default function Presence() {
  return (
    <section className="bg-white px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-medium uppercase text-brand">Our Presence</p>
        <div className="mt-1 flex flex-col gap-2 lg:flex-row lg:items-end lg:justify-between">
          <h2 className="text-xl font-medium md:text-2xl">
            Across Cities. United by Expertise.
          </h2>
          <p className="max-w-xs text-xs text-neutral-400">
            Our growing presence across India allows us to deliver local market
            insights and personalised support wherever your real estate journey
            takes you.
          </p>
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offices.map((o) => (
            <li
              key={o.city}
              className="overflow-hidden rounded-lg bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
            >
              <div className={`relative h-28 bg-gradient-to-br ${o.gradient}`}>
                <span className="absolute left-2 top-2 rounded bg-brand px-2 py-0.5 text-[10px] font-medium text-white">
                  {o.badge}
                </span>
              </div>
              <div className="p-3 text-[11px] text-neutral-600">
                <h3 className="text-sm font-medium text-black">{o.city}</h3>
                <p className="mt-2">📍 {o.address}</p>
                <p className="mt-1">🕘 Mon - Fri 9:30 AM - 6:30 PM</p>
                <p className="mt-1">📞 +91 9880083870</p>
                <p className="mt-1">✉ info@investoxpert.com</p>
                <div className="mt-3 flex gap-2">
                  <a href="#" className="flex-1 rounded border border-neutral-300 py-1.5 text-center font-medium text-black">
                    View On Maps
                  </a>
                  <a href="#" className="flex-1 rounded bg-brand py-1.5 text-center font-medium text-white">
                    Book Appointment
                  </a>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <ul className="mt-6 grid grid-cols-2 gap-6 rounded-lg bg-gradient-to-r from-black via-[#5a0f2c] to-[#8a1a45] p-6 text-white lg:grid-cols-4">
          {stats.map((s) => (
            <li key={s.label} className="lg:border-l lg:border-white/20 lg:pl-6 first:lg:border-l-0 first:lg:pl-0">
              <p className="text-lg font-semibold md:text-xl">{s.value}</p>
              <p className="text-[11px]">{s.label}</p>
              <p className="text-[10px] text-white/60">{s.sub}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}