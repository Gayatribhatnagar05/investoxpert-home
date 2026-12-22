const developers = [
  "Palm Olympia",
  "M3M",
  "LODHA",
  "DLF",
  "SOBHA",
  "OMAXE",
  "EMAAR",
];

export default function DevelopersStrip() {
  return (
    <section className="bg-[#f3f5f6] px-5 py-6 md:px-12 lg:px-[100px]">
      <div className="mx-auto flex max-w-[1240px] flex-col gap-4 lg:flex-row lg:items-center lg:gap-8">
        <p className="shrink-0 text-[10px] font-medium uppercase tracking-wide text-neutral-600 lg:border-r lg:border-neutral-300 lg:pr-8">
          Our trusted
          <br />
          developers
        </p>

        <ul className="flex flex-1 flex-wrap items-center gap-x-8 gap-y-3 lg:justify-between">
          {developers.map((name) => (
            <li
              key={name}
              className="text-sm font-semibold uppercase tracking-wider text-neutral-800 md:text-base"
            >
              {name}
            </li>
          ))}
        </ul>

        <span className="w-fit shrink-0 rounded-md border border-neutral-700 px-4 py-1.5 text-xs font-medium">
          &amp; 50+ More
        </span>
      </div>
    </section>
  );
}