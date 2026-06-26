import { Star } from "lucide-react";
import { cx } from "@/lib/utils";

export function Stars({ value, size = 14 }: { value: number; size?: number }) {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label={`${value} de 5 estrellas`}>
      {Array.from({ length: 5 }).map((_, i) => (
        <Star
          key={i}
          width={size}
          height={size}
          className={cx(i < Math.round(value) ? "fill-forest-glow text-forest-glow" : "text-ink-600")}
        />
      ))}
    </span>
  );
}
