import Image from "next/image";

export function GallerySection() {
  return (
    <section className="bg-black py-16 text-white md:py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--content-max)] px-5">
        <div className="mx-auto max-w-[600px] text-center">
          <h2 className="text-3xl font-bold md:text-4xl">
            See Our Work in Action
          </h2>
          <p className="mt-4 text-base text-white/80">
            A snapshot of recent installs, upgrades, and lighting projects across
            South East Queensland.
          </p>
        </div>
        <div className="relative mx-auto mt-12 aspect-[16/9] max-w-4xl overflow-hidden">
          <Image
            src="/images/gallery.webp"
            alt="Electrical installation project"
            fill
            className="object-cover"
            sizes="(max-width: 896px) 100vw, 896px"
          />
        </div>
      </div>
    </section>
  );
}
