export default function ConsultationBanner() {
  return (
    <section
      id="contact"
      className="bg-gradient-to-r from-black via-neutral-900 to-neutral-700 px-5 py-20 text-white md:px-12 lg:px-[100px] lg:py-28"
    >
      <div className="mx-auto max-w-[1240px]">
        <p className="text-sm uppercase tracking-wide text-white/80 md:text-base">
          Your journey start here
        </p>
        <h2 className="mt-2 text-3xl font-medium md:text-4xl">
          Schedule a Free Consultation
        </h2>
        <p className="mt-3 max-w-md text-xs text-white/80">
          A home is more than just a place, it’s where your story begins. We’re
          here to listen, guide, and make your dream home a reality, step by
          step.
        </p>
        <a
          href="#"
          className="mt-5 inline-block rounded bg-brand px-5 py-2 text-xs font-medium"
        >
          Contact Us
        </a>
      </div>
    </section>
  );
}