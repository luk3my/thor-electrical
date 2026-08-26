import Image from "next/image";
import Link from "next/link";
import { SiteHeader } from "@/components/site-header";

export function HeroSection() {
  return (
    <section className="relative min-h-[520px] overflow-hidden">
      <Image
        src="/images/powerlines.jpg"
        alt=""
        fill
        priority
        className="object-cover"
        sizes="100vw"
      />
      <div className="absolute inset-0 bg-black/40" aria-hidden />
      <SiteHeader variant="overlay" />
      <div className="relative mx-auto flex max-w-[var(--content-max)] flex-col items-center px-5 pb-24 pt-40 text-center text-white md:pb-32 md:pt-44">
        <h1 className="max-w-[670px] text-4xl font-bold leading-tight md:text-5xl md:leading-tight lg:text-6xl">
          Powering Your Home &amp; Business with Confidence
        </h1>
        <p className="mt-6 max-w-[880px] text-base leading-relaxed text-white/90 md:text-lg">
          Thor Electrical delivers safe, reliable electrical work for residential
          and commercial clients — from switchboard upgrades and lighting to
          emergency call-outs and compliance inspections.
        </p>
        <Link
          href="#contact"
          className="mt-8 inline-flex rounded-lg border border-white px-8 py-3 text-lg font-medium text-white transition hover:bg-white/10"
        >
          Get a Free Quote
        </Link>
      </div>
    </section>
  );
}
