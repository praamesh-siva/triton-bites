import { Button } from "@/components/ui/Button";

const stats = [
  { value: "15+", label: "Restaurants" },
  { value: "8", label: "Cuisines" },
  { value: "<3 mi", label: "From campus" },
];

const previewSpots = [
  { name: "Rubio's Coastal Grill", tag: "Mexican · $", score: "9/10 budget" },
  { name: "Better Buzz Coffee", tag: "Cafes · $$", score: "0.6 mi away" },
  { name: "In-N-Out Burger", tag: "Cheap Eats · $", score: "★ 4.5" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-triton-blue/10 bg-gradient-to-b from-triton-blue to-triton-blue-light">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -right-16 top-0 h-56 w-56 rounded-full bg-triton-gold/20 blur-3xl" />
        <div className="absolute -left-20 bottom-0 h-48 w-48 rounded-full bg-white/10 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12 lg:px-8 lg:py-20">
        <div>
          <p className="mb-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-triton-gold">
            Unofficial UCSD food guide
          </p>

          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            Find great food
            <span className="text-triton-gold"> near campus</span>
          </h1>

          <p className="mt-4 max-w-lg text-sm leading-relaxed text-white/75 sm:text-base">
            Browse restaurants around La Jolla and University City by cuisine,
            budget, distance, and student impressions — built for Tritons.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <Button
              href="/browse"
              size="sm"
              className="rounded-lg bg-triton-gold px-5 py-2.5 text-sm font-semibold text-triton-blue shadow-sm hover:bg-triton-gold/90"
            >
              Browse restaurants
            </Button>
            <Button
              href="/browse"
              variant="ghost"
              size="sm"
              className="rounded-lg border border-white/30 bg-white/10 px-5 py-2.5 text-sm font-semibold !text-white hover:border-white/50 hover:bg-white/20"
            >
              Find cheap eats
            </Button>
          </div>

          <dl className="mt-8 flex gap-6 sm:gap-8">
            {stats.map((stat) => (
              <div key={stat.label}>
                <dt className="text-[11px] font-medium uppercase tracking-wide text-white/50">
                  {stat.label}
                </dt>
                <dd className="mt-0.5 text-xl font-bold text-triton-gold sm:text-2xl">
                  {stat.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-sm sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-wide text-white/60">
              Popular near UCSD
            </p>
            <ul className="mt-3 space-y-2.5">
              {previewSpots.map((spot) => (
                <li
                  key={spot.name}
                  className="rounded-xl border border-white/10 bg-white px-3.5 py-3 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-triton-blue">
                        {spot.name}
                      </p>
                      <p className="mt-0.5 text-xs text-triton-blue/55">{spot.tag}</p>
                    </div>
                    <span className="shrink-0 rounded-full bg-triton-gold/15 px-2 py-0.5 text-[11px] font-medium text-triton-blue">
                      {spot.score}
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
