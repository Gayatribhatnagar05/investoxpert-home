export default function CtaBanner() {
  return (
    <section className="bg-[#ebebeb] px-5 py-12 md:px-12 lg:px-[100px] lg:py-16">
      <div className="mx-auto flex max-w-[1000px] flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-md">
          <h2 className="text-3xl font-medium leading-tight md:text-4xl">
            Your Dream Home Is Just One Connection Away
          </h2>
          <p className="mt-4 text-sm text-neutral-700">
            A personalized experience, expert guidance, and the right
            opportunities, all connected to help you invest with confidence.
          </p>
          <a
            href="#contact"
            className="mt-5 inline-block rounded bg-brand px-5 py-2.5 text-xs font-medium text-white"
          >
            Connect With Us Now →
          </a>
        </div>
        <div className="h-44 w-full rounded-lg bg-gradient-to-br from-neutral-300 to-neutral-400 md:w-64" />
      </div>
    </section>
  );
}