import Image from "next/image";
import Link from "next/link";

const reasons = [
  "Licensed and fully insured electricians",
  "Clear quotes with no hidden fees",
  "Compliance with Australian wiring standards",
  "Reliable scheduling and tidy workmanship",
];

export function AboutSection() {
  return (
    <section
      id="about"
      className="bg-[linear-gradient(90deg,#f4f4f4_0%,#f4f4f4_35%,#ffffff_35%,#ffffff_100%)] py-16 md:py-20 lg:py-24"
    >
      <div className="mx-auto grid max-w-[var(--content-max)] items-center gap-10 px-5 md:grid-cols-2 md:gap-16">
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src="/images/multmeter.jpg"
            alt="Electrician at work"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
        <div>
          <h2 className="text-3xl font-bold leading-snug text-primary md:text-4xl">
            Committed to Safety &amp; Customer Satisfaction
          </h2>
          <p className="mt-4 text-base leading-relaxed text-mono-2">
            With years of experience across homes, retail fit-outs, and light
            commercial sites, Thor Electrical has built a reputation for
            dependable service. We plan each job carefully so work is completed
            safely, on time, and to code.
          </p>
          <h3 className="mt-8 text-xl font-bold text-primary">
            Why choose us?
          </h3>
          <ol className="mt-4 list-decimal space-y-2 pl-5 text-mono-2">
            {reasons.map((item) => (
              <li key={item} className="pl-1">
                {item}
              </li>
            ))}
          </ol>
          <Link
            href="#contact"
            className="mt-8 inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
          >
            Get a Free Quote
          </Link>
        </div>
      </div>
    </section>
  );
}
