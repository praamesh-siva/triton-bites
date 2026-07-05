import { cn } from "@/lib/utils";

interface BadgeProps {
  children: React.ReactNode;
  variant?: "default" | "cuisine" | "rating" | "budget";
  className?: string;
}

const variantStyles = {
  default: "bg-triton-blue/10 text-triton-blue",
  cuisine: "bg-triton-gold/15 text-triton-blue",
  rating: "bg-amber-50 text-amber-700 border border-amber-200",
  budget: "bg-emerald-50 text-emerald-700 border border-emerald-200",
};

export function Badge({
  children,
  variant = "default",
  className,
}: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        variantStyles[variant],
        className,
      )}
    >
      {children}
    </span>
  );
}
