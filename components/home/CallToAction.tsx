import { Button } from "@/components/ui/Button";

export function CallToAction() {
  return (
    <section className="py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl bg-triton-blue px-5 py-8 sm:flex-row sm:items-center sm:px-8 sm:py-10">
          <div className="max-w-xl">
            <h2 className="text-xl font-bold text-white sm:text-2xl">
              Ready to find your next spot?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-white/70 sm:text-base">
              16 restaurants near UCSD, filterable by cuisine and budget.
            </p>
          </div>
          <Button
            href="/browse"
            size="sm"
            className="shrink-0 rounded-lg bg-triton-gold px-5 py-2.5 text-sm font-semibold text-triton-blue hover:bg-triton-gold/90"
          >
            View all restaurants →
          </Button>
        </div>
      </div>
    </section>
  );
}
