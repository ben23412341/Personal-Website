"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Anchor down to the next section. The app-wide Lenis provider intercepts the
 * hash link and eases the scroll, so no click handler is needed here. `lg` is
 * the same button in the same proportions, for where it stands on its own.
 */
export function ScrollCue({
  targetId,
  label = "Scroll",
  size = "default",
  className,
  ...props
}: Omit<React.ComponentProps<"a">, "href"> & {
  targetId: string;
  label?: string;
  size?: "default" | "lg";
}) {
  const lg = size === "lg";

  return (
    <a
      {...props}
      href={`#${targetId}`}
      className={cn(
        "group inline-flex shrink-0 items-center text-white/60 transition-colors duration-200 hover:text-white",
        lg ? "gap-4" : "gap-3",
        className,
      )}
    >
      <span
        className={cn(
          "font-mono uppercase tracking-[0.25em]",
          lg ? "text-[15px]" : "text-[11px]",
        )}
      >
        {label}
      </span>
      <span
        className={cn(
          "grid shrink-0 place-items-center rounded-full border border-white/25 transition-colors duration-200 group-hover:border-white",
          lg ? "size-14" : "size-10",
        )}
      >
        <ArrowDown
          className={cn(
            "transition-transform duration-300 group-hover:translate-y-0.5",
            lg ? "size-[22px]" : "size-4",
          )}
        />
      </span>
    </a>
  );
}
