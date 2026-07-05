const features = [
  {
    icon: "🎯",
    title: "Student-focused filters",
    description:
      "Narrow by cuisine, price, distance, and budget score in a few clicks.",
  },
  {
    icon: "💬",
    title: "Student impressions",
    description:
      "Short, honest summaries — not generic Yelp blurbs.",
  },
  {
    icon: "📍",
    title: "Distance from UCSD",
    description:
      "See how far each spot is before you commit to the walk or Uber.",
  },
  {
    icon: "💰",
    title: "Budget score",
    description:
      "A simple 1–10 score so you know what fits your dining dollars.",
  },
];

export function FeatureCards() {
  return (
    <section className="w-full bg-surface py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wide text-triton-blue/45">
            Why Triton Bites
          </p>
          <h2 className="mt-2 text-2xl font-bold text-triton-blue sm:text-3xl">
            Built for how students actually pick food
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-triton-blue/60 sm:text-base">
            Skip the endless scrolling. We surface what matters when you are
            hungry, on a budget, and somewhere near Geisel.
          </p>
        </div>

        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4 sm:mt-10">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="rounded-xl border border-triton-blue/8 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
            >
              <span className="text-2xl" role="img" aria-hidden="true">
                {feature.icon}
              </span>
              <h3 className="mt-3 text-sm font-semibold text-triton-blue sm:text-base">
                {feature.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-triton-blue/60">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
