import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-triton-blue/10 bg-triton-blue text-white">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-triton-gold text-triton-blue font-bold">
                T
              </span>
              <span className="text-lg font-bold">Triton Bites</span>
            </div>
            <p className="mt-3 max-w-sm text-sm text-white/70 leading-relaxed">
              An unofficial food discovery guide built by students, for students.
              Find the best eats near UCSD without the guesswork.
            </p>
          </div>

          <div className="flex gap-12">
            <div>
              <h3 className="text-sm font-semibold text-triton-gold">Explore</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <Link
                    href="/browse"
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    Browse Restaurants
                  </Link>
                </li>
                <li>
                  <Link
                    href="/browse"
                    className="text-sm text-white/70 hover:text-white transition-colors"
                  >
                    Cheap Eats
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-triton-gold">About</h3>
              <ul className="mt-3 space-y-2">
                <li>
                  <span className="text-sm text-white/70">Phase 1 — Mock Data</span>
                </li>
                <li>
                  <span className="text-sm text-white/70">Not affiliated with UCSD</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-center text-xs text-white/50">
          © {new Date().getFullYear()} Triton Bites. Made with 🌮 for Tritons.
        </div>
      </div>
    </footer>
  );
}
