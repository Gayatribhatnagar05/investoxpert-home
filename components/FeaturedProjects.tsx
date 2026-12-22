import ProjectFilters from "./ProjectFilters";

type Project = {
  name: string;
  location: string;
  price: string;
  config: string;
  possession: string;
  tag: string;
  gradient: string;
};

const projects: Project[] = [
  {
    name: "Samsara Vilasa 2.0",
    location: "Sector 63, Gurugram",
    price: "₹4.97 Cr*",
    config: "3,4 BHK",
    possession: "Possession Dec 2027",
    tag: "Luxury",
    gradient: "from-emerald-700 to-emerald-950",
  },
  {
    name: "Ace The Nest Noida",
    location: "Sector 22A, Greater Noida",
    price: "₹55 Lakhs*",
    config: "1 BHK residences",
    possession: "Under Construction",
    tag: "New Launch",
    gradient: "from-amber-600 to-orange-900",
  },
  {
    name: "M3M Capital Gurgaon",
    location: "Sector 113, Gurugram",
    price: "₹2.93 Cr*",
    config: "2,4 BHK",
    possession: "Possession Dec 2028",
    tag: "Premium",
    gradient: "from-sky-700 to-slate-900",
  },
  {
    name: "Emaar Urban Oasis",
    location: "Sector 71, Gurugram",
    price: "₹4 Cr*",
    config: "2,4 BHK",
    possession: "Under Construction",
    tag: "High ROI",
    gradient: "from-indigo-700 to-neutral-900",
  },
];

export default function FeaturedProjects() {
  return (
    <section className="bg-white px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto max-w-[1240px]">
        <p className="text-xs font-medium text-brand">Featured Projects</p>

        <div className="mt-1 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-xl font-medium md:text-2xl">
              Featured Project in Gurgaon <span className="text-brand">▾</span>
            </h2>
            <p className="mt-1 text-xs text-neutral-500">
              Curated opportunities matching your search.
            </p>
          </div>
          <ProjectFilters />
        </div>

        <ul className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((p, i) => (
            <li
              key={p.name}
              className="overflow-hidden rounded-lg bg-white shadow-[0_2px_12px_rgba(0,0,0,0.12)]"
            >
              <div
                className={`relative h-40 bg-gradient-to-br ${p.gradient}`}
              >
                <span className="absolute left-3 top-3 rounded bg-white px-2 py-0.5 text-[10px] font-medium">
                  {p.tag}
                </span>
              </div>

              <div className="p-4">
                <h3 className="text-sm font-medium">{p.name}</h3>
                <p className="mt-0.5 text-[11px] text-neutral-500">
                  {p.location}
                </p>
                <p className="mt-3 text-lg font-semibold">
                  {p.price}{" "}
                  <span className="text-[11px] font-normal text-neutral-500">
                    Onwards
                  </span>
                </p>
                <p className="mt-1 text-[11px] text-neutral-500">{p.config}</p>
                <p className="mt-2 inline-block rounded-full border border-emerald-600 px-2 py-0.5 text-[10px] text-emerald-700">
                  {p.possession}
                </p>

                <a
                  href="#"
                  className={`mt-4 flex items-center justify-between rounded px-3 py-2 text-xs font-medium text-white ${
                    i === 0 ? "bg-brand" : "bg-neutral-500"
                  }`}
                >
                  View Details <span>→</span>
                </a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}