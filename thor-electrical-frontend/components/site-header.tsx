import Image from "next/image";
import Link from "next/link";

const navLinks = [
  { label: "Home", href: "#" },
  { label: "About Us", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Contact Us", href: "#contact" },
];

function SocialIcon({ label }: { label: string }) {
  return (
    <span
      className="flex size-8 items-center justify-center rounded-full bg-primary text-xs font-semibold text-white"
      aria-hidden
    >
      {label.slice(0, 1)}
    </span>
  );
}

type SiteHeaderProps = {
  variant?: "default" | "overlay";
};

export function SiteHeader({ variant = "default" }: SiteHeaderProps) {
  const isOverlay = variant === "overlay";
  const textClass = isOverlay ? "text-white" : "text-primary";
  const borderClass = isOverlay ? "border-white/30" : "border-mono-3";
  return (
    <header className={isOverlay ? "absolute inset-x-0 top-0 z-20" : "border-b border-mono-3 bg-white"}>
      <div className="mx-auto max-w-[var(--content-max)] px-5 pt-6 pb-6">
        <div className="grid grid-cols-1 items-center gap-4 md:grid-cols-3">
          <div className="hidden items-center gap-2 md:flex">
            <SocialIcon label="Instagram" />
            <SocialIcon label="Facebook" />
            <SocialIcon label="LinkedIn" />
          </div>
          <div
            className={`flex items-center justify-center gap-3 text-xl font-bold uppercase tracking-wide md:text-2xl ${textClass}`}
          >
            <Image
              src="/images/thor-electrical-bolt-icon.svg"
              alt=""
              width={40}
              height={40}
              className={`size-9 shrink-0 md:size-10 ${isOverlay ? "" : "invert"}`}
              aria-hidden
            />
            <span>Thor Electrical</span>
          </div>
          <div className="flex justify-center md:justify-end">
            <Link
              href="#contact"
              className="inline-flex rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-white transition hover:bg-primary-hover"
            >
              Get a Free Quote
            </Link>
          </div>
        </div>
      </div>
      <nav
        className={`border-y ${borderClass} ${isOverlay ? "bg-black/20 backdrop-blur-sm" : "bg-white"}`}
      >
        <ul className={`mx-auto flex max-w-[var(--content-max)] flex-wrap items-center justify-center gap-x-8 gap-y-2 px-5 py-5 text-sm ${textClass}`}>
          {navLinks.map((link) => (
            <li key={link.label}>
              <Link href={link.href} className="transition hover:opacity-70">
                {link.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
