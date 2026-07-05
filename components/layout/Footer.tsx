import Link from "next/link";

const footerLinks = [
  { href: "/browse", label: "Browse Restaurants" },
  { href: "/recipes", label: "Recipes" },
  { href: "/food-security", label: "Food Security" },
];

export function Footer() {
  return (
    <footer className="w-full border-t border-triton-blue/10 bg-triton-blue text-white">
      <div className="mx-auto max-w-6xl px-4 py-6 sm:px-6 sm:py-7 lg:px-8">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between sm:gap-8">
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-triton-gold text-sm font-bold text-triton-blue">
                T
              </span>
              <span className="text-base font-bold tracking-tight">Triton Bites</span>
            </div>
            <p className="mt-2 max-w-sm text-xs leading-relaxed text-white/70 sm:text-sm">
              An unofficial food discovery guide for students near UCSD.
            </p>
          </div>

          <nav aria-label="Footer navigation" className="w-full sm:w-auto sm:pt-0.5">
            <ul className="flex flex-wrap gap-x-5 gap-y-2 sm:flex-col sm:items-end sm:gap-1.5">
              {footerLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-white/75 transition-colors hover:text-triton-gold"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-5 flex flex-col gap-1.5 border-t border-white/10 pt-4 sm:mt-6 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <p className="text-xs text-white/55">
            Verified local data + Google Places info
          </p>
          <p className="text-xs text-white/55">Not affiliated with UCSD</p>
        </div>

        <p className="mt-3 text-center text-[11px] text-white/45 sm:text-xs">
          © {new Date().getFullYear()} Triton Bites. Built for UCSD students.
        </p>
      </div>
    </footer>
  );
}
