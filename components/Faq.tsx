const faqs = [
  "How does InvestXpert help me choose the right property?",
  "Do you charge any fees for consultation?",
  "Can I get expert guidance for NRI investments?",
  "How do I schedule a site visit or consultation?",
  "What documents are required to book a property?",
];

export default function Faq() {
  return (
    <section className="bg-white">
      <div className="grid lg:grid-cols-2">
        <div className="px-5 py-12 md:px-12 lg:py-16 lg:pl-[100px] lg:pr-12">
          <p className="text-[10px] font-medium uppercase text-brand">
            — Frequently Asked Questions
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight md:text-4xl">
            Every Great Investment Starts With{" "}
            <span className="text-brand">A Conversation</span>
          </h2>
          <p className="mt-4 max-w-sm text-xs text-neutral-600">
            Whether you’re buying your first home or expanding your portfolio,
            connect with our advisors to discover opportunities aligned with
            your goals.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a href="#contact" className="rounded bg-brand px-4 py-2.5 text-[11px] font-medium text-white">
              Schedule A Free Consultation →
            </a>
            <a href="#contact" className="rounded bg-neutral-500 px-4 py-2.5 text-[11px] font-medium text-white">
              Talk To An Investment Advisor
            </a>
          </div>
        </div>
        <div className="min-h-64 bg-gradient-to-br from-neutral-700 to-black" />
      </div>

      <div className="px-5 pb-12 md:px-12 lg:px-[100px]">
        <div className="mx-auto flex max-w-[1000px] flex-col gap-6 rounded-lg bg-neutral-50 p-6 md:flex-row">
          <div className="flex items-center gap-4 md:w-1/3">
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-full border-2 border-brand text-2xl text-brand">
              ?
            </span>
            <div>
              <h3 className="text-sm font-semibold">Still have questions?</h3>
              <p className="mt-1 text-[10px] uppercase text-neutral-500">
                Explore answers to some of the most common queries from
                investors like you.
              </p>
              <a href="#" className="mt-2 inline-block text-[10px] font-medium uppercase text-brand">
                View all FAQs →
              </a>
            </div>
          </div>

          <div className="flex-1 md:border-l md:border-neutral-200 md:pl-6">
            {faqs.map((q) => (
              <details key={q} className="group border-b border-neutral-200 py-1.5 text-xs">
                <summary className="flex cursor-pointer list-none items-center justify-between">
                  {q}
                  <span className="text-brand group-open:hidden">+</span>
                  <span className="hidden text-brand group-open:inline">−</span>
                </summary>
                <p className="py-2 text-neutral-500">
                  Our advisors will walk you through this on a free
                  consultation call. Contact us to know more.
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}