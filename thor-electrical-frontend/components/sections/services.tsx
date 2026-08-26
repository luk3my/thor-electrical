import Image from "next/image";

const services = [
  {
    icon: "/images/icon-home.png",
    title: "Residential",
    description: "Rewires, power points, lighting, smoke alarms, and renovations",
  },
  {
    icon: "/images/icon-tools.png",
    title: "Commercial",
    description: "Fit-outs, maintenance contracts, and three-phase installations",
  },
  {
    icon: "/images/icon-drawing.png",
    title: "Switchboards",
    description: "Upgrades, safety switches, and load assessments",
  },
  {
    icon: "/images/icon-lightning.png",
    title: "Emergency & data",
    description: "Fault finding, EV chargers, data cabling, and after-hours call-outs",
  },
];

export function ServicesSection() {
  return (
    <section id="services" className="py-16 md:py-20 lg:py-24">
      <div className="mx-auto max-w-[var(--content-max)] px-5">
        <div className="mx-auto max-w-[600px] text-center">
          <h2 className="text-3xl font-bold text-primary md:text-4xl">
            Expert Electrical Solutions for Every Project
          </h2>
          <p className="mt-4 text-base text-mono-2">
            From single-room upgrades to full commercial fit-outs, we keep your
            property powered safely and efficiently.
          </p>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service) => (
            <article
              key={service.title}
              className="border border-mono-3 p-6 transition hover:border-mono-2"
            >
              <Image
                src={service.icon}
                alt=""
                width={53}
                height={53}
                className="mb-4"
              />
              <h3 className="text-lg font-bold text-primary">
                {service.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-mono-2">
                {service.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
