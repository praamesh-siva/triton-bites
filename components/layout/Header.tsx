import Link from "next/link";

const navLinks = [
  { href: "/", label: "Home", shortLabel: "Home" },
  { href: "/browse", label: "Browse", shortLabel: "Browse" },
  { href: "/recipes", label: "Recipes", shortLabel: "Recipes" },
  {
    href: "/food-security",
    label: "Food Security",
    shortLabel: "Food Sec.",
  },
];

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-triton-blue/10 bg-white/95 backdrop-blur-md">
      <div className="mx-auto max-w-6xl px-4 py-2.5 sm:px-6 sm:py-3 lg:px-8">
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
          <Link
            href="/"
            className="group flex min-w-0 shrink-0 items-center gap-2 sm:gap-2.5"
          >
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-triton-blue text-base font-bold text-triton-gold transition-transform group-hover:scale-105 sm:h-9 sm:w-9 sm:text-lg">
              T
            </span>
            <div className="flex min-w-0 flex-col justify-center">
              <span className="text-base font-bold leading-tight text-triton-blue sm:text-lg">
                Triton Bites
              </span>
              <span className="mt-0.5 text-[10px] font-medium uppercase leading-tight tracking-wide text-triton-blue/50 sm:text-[11px]">
                UCSD Food Guide
              </span>
            </div>
          </Link>

          <nav className="grid w-full grid-cols-4 gap-1 sm:flex sm:w-auto sm:items-center sm:justify-end sm:gap-1">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-lg px-1.5 py-1.5 text-center text-[11px] font-medium text-triton-blue/70 transition-colors hover:bg-triton-blue/5 hover:text-triton-blue sm:px-3 sm:py-2 sm:text-sm"
              >
                <span className="sm:hidden">{link.shortLabel}</span>
                <span className="hidden sm:inline">{link.label}</span>
              </Link>
            ))}
          </nav>
        </div>
      </div>
    </header>
  );
}
