import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Food Security | Triton Bites",
  description:
    "Food security resources for UCSD students — CalFresh, grocery tips, cheap meals, and campus basic needs support.",
};

type ResourceLink = {
  label: string;
  href: string;
  external?: boolean;
};

const sections: {
  id: string;
  title: string;
  description: string;
  links: ResourceLink[];
  tips: string[];
}[] = [
  {
    id: "calfresh",
    title: "CalFresh & EBT",
    description:
      "CalFresh is California's food stamp program. Many UCSD students qualify based on income, and benefits can be used at grocery stores and some farmers markets near campus.",
    links: [
      {
        label: "Apply for CalFresh",
        href: "https://www.getcalfresh.org/en/",
        external: true,
      },
      {
        label: "UCSD CalFresh outreach info",
        href: "https://calfresh.ucsd.edu/",
        external: true,
      },
      {
        label: "UCSD CalFresh student eligibility",
        href: "https://basicneeds.ucsd.edu/food-security/calfresh/eligibility.html",
        external: true,
      },
    ],
    tips: [
      "Student employment and financial aid may still qualify you — apply even if you receive aid.",
      "Keep your award letter and pay stubs handy when applying.",
      "EBT works at most major grocery chains in San Diego.",
    ],
  },
  {
    id: "grocery",
    title: "Grocery tips",
    description:
      "Stretch your budget at stores near La Jolla and University City with a few simple shopping habits.",
    links: [
      {
        label: "SNAP retailer locator",
        href: "https://www.fns.usda.gov/snap/retailer-locator",
        external: true,
      },
    ],
    tips: [
      "Shop store brands — they're often 20–40% cheaper with similar quality.",
      "Buy rice, beans, eggs, and frozen veggies as pantry staples.",
      "Go on weekday mornings to avoid crowds and catch restocked sale items.",
    ],
  },
  {
    id: "meals",
    title: "Cheap meal ideas",
    description:
      "Quick, filling meals you can make in a dorm kitchen or apartment without spending much per serving.",
    links: [
      { label: "Browse cheap eats near campus", href: "/browse" },
    ],
    tips: [
      "Rice bowl: rice + frozen veggies + egg + soy sauce (~$2/serving).",
      "Bean & cheese quesadilla with a side of salsa (~$1.50/serving).",
      "Oatmeal with peanut butter and banana for a cheap, filling breakfast.",
    ],
  },
  {
    id: "resources",
    title: "Campus & basic needs resources",
    description:
      "UCSD offers support if you're facing food insecurity. These campus resources can help bridge the gap.",
    links: [
      {
        label: "UCSD Triton Food Pantry",
        href: "https://basicneeds.ucsd.edu/triton-food-pantry/index.html",
        external: true,
      },
      {
        label: "UCSD Basic Needs contact/resources",
        href: "https://basicneeds.ucsd.edu/",
        external: true,
      },
    ],
    tips: [
      "The Triton Food Pantry is free for all registered students — no proof of need required.",
      "Basic Needs can connect you with short-term emergency support.",
      "Graduate and undergraduate students are both eligible for most programs.",
    ],
  },
];

const linkClassName =
  "text-sm font-medium text-triton-blue underline decoration-triton-gold/60 underline-offset-2 transition-colors hover:text-triton-blue-light";

function ResourceLinkItem({ link }: { link: ResourceLink }) {
  if (link.external) {
    return (
      <a
        href={link.href}
        target="_blank"
        rel="noopener noreferrer"
        className={linkClassName}
      >
        {link.label} →
      </a>
    );
  }

  return (
    <Link href={link.href} className={linkClassName}>
      {link.label} →
    </Link>
  );
}

export default function FoodSecurityPage() {
  return (
    <div className="bg-surface min-h-full">
      <div className="border-b border-triton-blue/10 bg-white">
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-wide text-triton-blue/45">
            Resources
          </p>
          <h1 className="mt-2 text-2xl font-bold text-triton-blue sm:text-3xl">
            Food Security
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-triton-blue/65 sm:text-base">
            Food insecurity affects many college students — you are not alone.
            This page gathers practical resources for UCSD students looking to
            eat well on a tight budget, access CalFresh/EBT, find affordable
            groceries, and get campus support when you need it.
          </p>
        </div>
      </div>

      <div className="mx-auto max-w-3xl space-y-6 px-4 py-8 sm:px-6 lg:px-8">
        {sections.map((section) => (
          <section
            key={section.id}
            id={section.id}
            className="rounded-xl border border-triton-blue/10 bg-white p-5 sm:p-6"
          >
            <h2 className="text-lg font-semibold text-triton-blue">
              {section.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-triton-blue/65">
              {section.description}
            </p>

            <ul className="mt-4 space-y-2">
              {section.links.map((link) => (
                <li key={link.label}>
                  <ResourceLinkItem link={link} />
                </li>
              ))}
            </ul>

            <div className="mt-5 rounded-lg bg-triton-gold/10 px-4 py-3">
              <p className="text-xs font-semibold uppercase tracking-wide text-triton-blue/50">
                Quick tips
              </p>
              <ul className="mt-2 space-y-1.5">
                {section.tips.map((tip) => (
                  <li
                    key={tip}
                    className="flex gap-2 text-sm text-triton-blue/75"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-triton-gold" />
                    {tip}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
