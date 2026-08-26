import Image from "next/image";

export function TestimonialSection() {
  return (
    <section className="bg-mono-4 py-16 md:py-20 lg:py-24">
      <div className="mx-auto grid max-w-[var(--content-max)] items-center gap-10 px-5 md:grid-cols-2 md:gap-16">
        <div>
          <p className="mb-4 text-sm font-medium tracking-widest text-mono-2">
            ★★★★★
          </p>
          <blockquote className="text-2xl font-medium leading-snug text-mono-1 md:text-3xl">
            Thor Electrical upgraded our switchboard and rewired the kitchen.
            Professional, on time, and they left the place spotless.
          </blockquote>
          <p className="mt-6 font-semibold text-primary">James Mitchell</p>
          <p className="mt-1 text-sm text-mono-2">Homeowner, Brisbane</p>
        </div>
        <div className="relative aspect-[4/3] w-full overflow-hidden">
          <Image
            src="/images/testimonial.jpg"
            alt="Completed electrical project"
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        </div>
      </div>
    </section>
  );
}
