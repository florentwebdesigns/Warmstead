import type { Rating } from "@/lib/shopify/types";

/**
 * Average star rating and review count from the reviews app (Judge.me writes
 * them to the standard reviews.rating / reviews.rating_count metafields).
 * Renders nothing until a product has at least one real review.
 */
export function Stars({ rating, size = "sm", className = "" }: { rating: Rating | null; size?: "sm" | "md"; className?: string }) {
  if (!rating || rating.count < 1) return null;
  const pct = Math.max(0, Math.min(100, (rating.value / rating.max) * 100));
  const star = size === "md" ? "text-[1.05rem]" : "text-[0.85rem]";
  return (
    <p className={`flex items-center gap-2 ${className}`}>
      <span className={`relative inline-block leading-none tracking-[0.12em] ${star}`} aria-hidden="true">
        <span className="text-espresso/20">★★★★★</span>
        <span className="absolute inset-0 overflow-hidden whitespace-nowrap text-caramel" style={{ width: `${pct}%` }}>
          ★★★★★
        </span>
      </span>
      <span className="sr-only">
        Rated {rating.value.toFixed(1)} out of {rating.max}
      </span>
      <span className="text-[0.8125rem] text-walnut tabular-nums">
        {rating.value.toFixed(1)} ({rating.count} {rating.count === 1 ? "review" : "reviews"})
      </span>
    </p>
  );
}
