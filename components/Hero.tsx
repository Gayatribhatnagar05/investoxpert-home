import Image from "next/image";
import SearchBox from "./SearchBox";

export default function Hero() {
  return (
    <section className="relative flex min-h-[640px] items-center overflow-hidden bg-black text-white lg:min-h-[820px]">
      <Image
        src="/images/hero.jpg"
        alt="Happy family at home"
        fill
        priority
        sizes="100vw"
        className="object-cover object-right"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black via-black/70 to-transparent" />
      <div className="absolute inset-0 bg-black/40 md:hidden" />

      <div className="relative z-10 w-full px-5 pt-24 md:px-12 lg:px-[100px]">
        <div className="max-w-[560px]">
          <p className="text-sm uppercase tracking-wide md:text-base">
            Trusted by 10,000+ property buyers
          </p>
          <h1 className="mt-3 text-5xl font-semibold leading-tight md:text-7xl">
            India’s
            <span className="block text-2xl md:text-3xl">
              <span className="text-brand">#1</span> Real Estate Partner
            </span>
          </h1>
          <p className="mt-5 max-w-md text-sm text-white/90 md:text-base">
            We don’t just help you find a property. From identifying
            high-potential opportunities to supporting you beyond the
            purchase, InvestoXpert brings the expertise needed to help you
            invest with confidence all across India.
          </p>
        </div>

        <SearchBox />
      </div>
    </section>
  );
}