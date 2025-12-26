"use client";

import { memo, useRef } from "react";
import clsx from "clsx";

export const PriceCell = memo(({ price }: { price: number }) => {
  const prev = useRef(price);
  const up = price >= prev.current;
  prev.current = price;

  return (
    <span
      className={clsx(
        "transition-colors duration-300 font-mono",
        up ? "text-[var(--green-up)]" : "text-[var(--red-down)]"
      )}
    >
      ${price.toFixed(2)}
    </span>
  );
});
