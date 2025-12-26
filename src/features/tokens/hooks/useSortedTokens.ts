import { useMemo, useState } from "react";
import type { Token } from "../types";

export function useSortedTokens(tokens: Token[]) {
  const [key, setKey] = useState<"price" | "volume">("price");
  const [direction, setDirection] = useState<"asc" | "desc">("desc");

  const sorted = useMemo(() => {
    return [...tokens].sort((a, b) => {
      const diff = a[key] - b[key];
      return direction === "asc" ? diff : -diff;
    });
  }, [tokens, key, direction]);

  return {
    sorted,
    sortKey: key,
    direction,
    setKey,
    setDirection,
  };
}
