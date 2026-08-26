import Link from "next/link";

const quickLinks = ["Home", "About Us", "Services", "Contact Us"];

export function SiteFooter() {
  return (
    <footer id="contact" className="bg-black text-white">
      <div className="mx-auto max-w-[var(--content-max)] px-5 py-14">
        <div className="grid gap-12 lg:grid-cols-2">
          <div>
            <p className="text-4xl font-bold text-white">Thor Electrical</p>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-white/90">
              Licensed electrical services for homes, businesses, and light
              industrial sites across South East Queensland.
            </p>
          </div>
          <div className="grid gap-10 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-bold uppercase tracking-wide">
                Quick links
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-white/85">
                {quickLinks.map((label) => (
                  <li key={label}>
                    <Link href="#" className="hover:text-white">
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-6">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide">
                  Location
                </h3>
                <div className="mt-3 rounded-lg bg-[#303030] px-3 py-3 text-xs leading-relaxed">
                  42 Industrial Ave, Brisbane QLD 4000, Australia
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wide">
                  Contact us
                </h3>
                <div className="mt-3 rounded-lg bg-[#303030] px-3 py-3 text-xs leading-relaxed">
                  <p>+61 7 3000 0000</p>
                  <p className="mt-1">hello@thorelectrical.com.au</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        <p className="mt-16 border-t border-[#222] pt-6 text-center text-sm text-white/70">
          Copyright © {new Date().getFullYear()} Thor Electrical Services. Mock
          layout based on TradeCraft theme structure.
        </p>
      </div>
    </footer>
  );
}
