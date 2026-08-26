import Image from "next/image";
import Link from "next/link";

export function CtaSection() {
  return (
    <section className="relative overflow-hidden py-20 md:py-28">
      <Image
        src="/images/cta.jpg"
        alt=""
        fill
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden />
      <div className="relative mx-auto grid max-w-[var(--content-max)] items-center gap-8 px-5 md:grid-cols-2">
        <h2 className="text-4xl font-bold leading-tight text-white md:text-5xl lg:text-7xl">
          Let&apos;s work together
        </h2>
        <div className="flex flex-wrap justify-start gap-3 md:justify-end">
          <Link
            href="#contact"
            className="inline-flex rounded-lg border border-white bg-white px-6 py-3 text-sm font-medium text-primary transition hover:bg-white/90"
          >
            Get a Free Quote
          </Link>
          <Link
            href="#services"
            className="inline-flex rounded-lg bg-primary px-6 py-3 text-sm font-medium text-white transition hover:bg-primary-hover"
          >
            Our Services
          </Link>
        </div>
      </div>
    </section>
  );
}
