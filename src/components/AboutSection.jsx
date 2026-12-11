import ChapterMapPhone from './ChapterMapPhone';

export default function AboutSection({ about }) {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-24 bg-songket-dots text-navy py-20 sm:py-28 lg:py-36"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left 7 Columns: Editorial Story */}
          <div className="lg:col-span-7">
            <h2
              id="about-heading"
              className="font-display font-bold text-3xl sm:text-5xl lg:text-[3.25rem] leading-[1.06] tracking-[-0.025em] text-navy max-w-[18ch]"
            >
              What is {about.name}?
            </h2>

            <p className="mt-8 font-display font-medium text-xl sm:text-2xl lg:text-[1.7rem] leading-snug text-navy border-l-2 border-red pl-5">
              {about.name_meaning}
            </p>

            <p className="mt-7 text-base sm:text-lg text-navy/80 leading-relaxed max-w-[60ch]">
              {about.description}
            </p>

          </div>

          {/* Right 5 Columns: Ruled Typographic Ledger of Key Facts */}
          <div className="lg:col-span-5 lg:border-l lg:border-navy/15 lg:pl-12">
            <h3 className="font-display font-bold text-xl text-navy mb-6">
              Rantau UK in figures
            </h3>
            <dl className="divide-y divide-navy/15 border-y border-navy/15">
              {about.key_facts.map((fact) => (
                <div
                  key={fact.label}
                  className="group row-interactive py-5 px-2 flex items-baseline justify-between gap-4 hover:bg-navy/[0.035]"
                >
                  <dt className="text-sm sm:text-base text-navy/75 font-medium transition-colors group-hover:text-navy">
                    {fact.label}
                  </dt>
                  <dd className="font-display font-extrabold text-3xl sm:text-4xl lg:text-[2.6rem] tracking-tight text-navy tabular-nums shrink-0 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:text-red">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <ChapterMapPhone chapters={about.chapters} />
      </div>
    </section>
  );
}
